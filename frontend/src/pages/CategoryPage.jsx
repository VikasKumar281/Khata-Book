import React, {
  useEffect,
  useState,
} from "react";

import api from "../api";

export default function CategoryPage({
  category,
  color,
  icon,
  valueLabel = "Amount (₹)",
  unit = "₹",
  showPerson = false,
}) {
  const [entries, setEntries] =
    useState([]);

  const [date, setDate] =
    useState(
      new Date()
        .toISOString()
        .slice(0, 10)
    );

  const [amount, setAmount] =
    useState("");

  const [note, setNote] =
    useState("");

  const [personName, setPersonName] =
    useState("");

  const [status, setStatus] =
    useState("Pending");

  const [editingId, setEditingId] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const fetchEntries =
    async () => {
      setLoading(true);

      try {
        const res =
          await api.get(
            "/entries",
            {
              params: {
                category,
              },
            }
          );

        setEntries(res.data);
      } catch (err) {
        setError(
          "Unable to load data."
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchEntries();
  }, [category]);

  const resetForm = () => {
    setDate(
      new Date()
        .toISOString()
        .slice(0, 10)
    );

    setAmount("");
    setNote("");
    setPersonName("");
    setStatus("Pending");
    setEditingId(null);
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const payload = {
          category,
          date,
          amount,
          note,
          personName,
          status,
        };

        if (editingId) {
          await api.put(
            `/entries/${editingId}`,
            payload
          );
        } else {
          await api.post(
            "/entries",
            payload
          );
        }

        resetForm();
        fetchEntries();
      } catch (err) {
        setError(
          err.response?.data
            ?.message ||
            "Unable to save."
        );
      }
    };

  const handleEdit = (
    entry
  ) => {
    setEditingId(entry._id);

    setDate(
      entry.date.slice(0, 10)
    );

    setAmount(entry.amount);

    setNote(
      entry.note || ""
    );

    setPersonName(
      entry.personName || ""
    );

    setStatus(
      entry.status ||
        "Pending"
    );
  };

  const handleDelete =
    async (id) => {
      if (
        !window.confirm(
          "Delete this entry?"
        )
      )
        return;

      await api.delete(
        `/entries/${id}`
      );

      fetchEntries();
    };

  const total =
    entries.reduce(
      (sum, item) =>
        sum +
        Number(
          item.amount || 0
        ),
      0
    );

  return (
    <div
      className="page-container"
      style={{
        "--accent": color,
      }}
    >
      <h1 className="page-title">
        {icon} {category}
      </h1>

      <div className="summary-card">
        <span>
          Total {category}
        </span>

        <strong>
          {unit}
          {total.toLocaleString(
            "en-IN"
          )}
        </strong>
      </div>

      <form
        className="entry-form"
        onSubmit={
          handleSubmit
        }
      >
        <div className="form-row">
          <label>
            Date

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(
                  e.target.value
                )
              }
              required
            />
          </label>

          <label>
            {valueLabel}

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
              required
            />
          </label>
        </div>

        {showPerson && (
          <>
            <label>
              Person Name

              <input
                type="text"
                value={
                  personName
                }
                onChange={(
                  e
                ) =>
                  setPersonName(
                    e.target
                      .value
                  )
                }
                placeholder="Enter Name"
                required
              />
            </label>

            <label>
              Status

              <select
                value={
                  status
                }
                onChange={(
                  e
                ) =>
                  setStatus(
                    e.target
                      .value
                  )
                }
              >
                <option>
                  Pending
                </option>

                <option>
                  Completed
                </option>
              </select>
            </label>
          </>
        )}

        <label>
          Note

          <input
            type="text"
            value={note}
            onChange={(e) =>
              setNote(
                e.target.value
              )
            }
          />
        </label>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
          >
            {editingId
              ? "Update Entry"
              : "+ Add Entry"}
          </button>

          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={
                resetForm
              }
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="table-card">
        {loading ? (
          <p>
            Loading...
          </p>
        ) : entries.length ===
          0 ? (
          <p className="muted">
            No entries found.
          </p>
        ) : (
          <div
            style={{
              overflowX:
                "auto",
            }}
          >
            <table>
              <thead>
                <tr>
                  <th>Date</th>

                  {showPerson && (
                    <th>
                      Person
                    </th>
                  )}

                  <th>
                    Amount
                  </th>

                  {showPerson && (
                    <th>
                      Status
                    </th>
                  )}

                  <th>
                    Note
                  </th>

                  <th>
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {entries.map(
                  (
                    entry
                  ) => (
                    <tr
                      key={
                        entry._id
                      }
                    >
                      <td>
                        {new Date(
                          entry.date
                        ).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>

                      {showPerson && (
                        <td>
                          {entry.personName ||
                            "-"}
                        </td>
                      )}

                      <td>
                        ₹
                        {Number(
                          entry.amount
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </td>

                      {showPerson && (
                        <td>
                          {entry.status}
                        </td>
                      )}

                      <td>
                        {entry.note ||
                          "-"}
                      </td>

                      <td className="row-actions">
                        <button
                          onClick={() =>
                            handleEdit(
                              entry
                            )
                          }
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              entry._id
                            )
                          }
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}