import React, { useEffect, useState } from "react";
import api from "../api";

export default function History() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/entries");
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const groupedEntries = entries.reduce(
    (acc, entry) => {
      const date = new Date(entry.date)
        .toLocaleDateString("en-IN");

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(entry);

      return acc;
    },
    {}
  );

  return (
    <div className="page-container">
      <h1 className="page-title">
        📜 History
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : Object.keys(groupedEntries)
          .length === 0 ? (
        <p className="muted">
          No history available.
        </p>
      ) : (
        Object.entries(groupedEntries).map(
          ([date, records]) => (
            <div
              key={date}
              className="table-card"
              style={{
                marginBottom: "20px",
              }}
            >
              <h3>{date}</h3>

              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Details</th>
                    <th>Amount</th>
                    <th>Note</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((entry) => (
                    <tr key={entry._id}>
                      <td>
                        {entry.category}
                      </td>

                      <td>
                        {entry.category ===
                        "Work Timing" ? (
                          <>
                            {entry.startTime}
                            {" → "}
                            {entry.endTime}
                            <br />
                            {entry.hoursWorked}
                            h
                          </>
                        ) : (
                          "-"
                        )}
                      </td>

                      <td>
                        {entry.category ===
                        "Work Timing"
                          ? `₹ ${Number(
                              entry.earnings ||
                                0
                            ).toLocaleString(
                              "en-IN"
                            )}`
                          : `₹ ${Number(
                              entry.amount ||
                                0
                            ).toLocaleString(
                              "en-IN"
                            )}`}
                      </td>

                      <td>
                        {entry.note ||
                          "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )
      )}
    </div>
  );
}