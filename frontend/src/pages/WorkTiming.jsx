import React, { useEffect, useState } from "react";
import api from "../api";

export default function WorkTiming() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [startHour, setStartHour] = useState("9");
  const [startMinute, setStartMinute] = useState("00");
  const [startPeriod, setStartPeriod] = useState("AM");

  const [endHour, setEndHour] = useState("5");
  const [endMinute, setEndMinute] = useState("00");
  const [endPeriod, setEndPeriod] = useState("PM");

  const [rate, setRate] = useState("");
  const [note, setNote] = useState("");

  const convertTo24Hour = (
    hour,
    minute,
    period
  ) => {
    let h = parseInt(hour);

    if (period === "PM" && h !== 12)
      h += 12;

    if (period === "AM" && h === 12)
      h = 0;

    return h * 60 + parseInt(minute);
  };

  const startMinutes = convertTo24Hour(
    startHour,
    startMinute,
    startPeriod
  );

  const endMinutes = convertTo24Hour(
    endHour,
    endMinute,
    endPeriod
  );

  const totalMinutes = Math.max(
    endMinutes - startMinutes,
    0
  );

  const hours = Math.floor(
    totalMinutes / 60
  );

  const minutes = totalMinutes % 60;

  const decimalHours =
    totalMinutes / 60;

  const earnings =
    decimalHours *
    (Number(rate) || 0);

  const hoursList = Array.from(
    { length: 12 },
    (_, i) => i + 1
  );

  const minuteList = Array.from(
    { length: 60 },
    (_, i) =>
      String(i).padStart(2, "0")
  );

  const fetchEntries = async () => {
    try {
      const res = await api.get(
        "/entries",
        {
          params: {
            category:
              "Work Timing",
          },
        }
      );

      setEntries(
        [...res.data].sort(
          (a, b) =>
            new Date(b.date) -
            new Date(a.date)
        )
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      await api.post("/entries", {
        category: "Work Timing",

        date,

        startTime: `${startHour}:${startMinute} ${startPeriod}`,

        endTime: `${endHour}:${endMinute} ${endPeriod}`,

        hoursWorked:
          decimalHours,

        ratePerHour:
          Number(rate),

        earnings,

        amount: earnings,

        note,
      });

      setRate("");
      setNote("");

      fetchEntries();

      alert(
        "Entry Saved Successfully ✅"
      );
    } catch (err) {
      console.error(err);
    }
  };

  const today = new Date()
    .toISOString()
    .slice(0, 10);

  const todayEntries =
    entries.filter(
      (item) =>
        new Date(item.date)
          .toISOString()
          .slice(0, 10) === today
    );

  const totalHours =
    todayEntries.reduce(
      (sum, item) =>
        sum +
        Number(
          item.hoursWorked || 0
        ),
      0
    );

  const totalEarnings =
    todayEntries.reduce(
      (sum, item) =>
        sum +
        Number(
          item.earnings || 0
        ),
      0
    );

  return (
    <div className="page-container">
      <h1 className="page-title">
        ⏱️ Work Timing
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <div className="summary-card">
          <span>
            Today's Hours
          </span>

          <strong>
            {totalHours.toFixed(2)} hrs
          </strong>
        </div>

        <div className="summary-card">
          <span>
            Today's Earnings
          </span>

          <strong>
            ₹{" "}
            {totalEarnings.toLocaleString(
              "en-IN"
            )}
          </strong>
        </div>
      </div>

      <form
        className="entry-form"
        onSubmit={handleSave}
      >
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
          />
        </label>

        <h3>Start Time</h3>

        <div className="form-row">
          <select
            value={startHour}
            onChange={(e) =>
              setStartHour(
                e.target.value
              )
            }
          >
            {hoursList.map(
              (h) => (
                <option key={h}>
                  {h}
                </option>
              )
            )}
          </select>

          <select
            value={startMinute}
            onChange={(e) =>
              setStartMinute(
                e.target.value
              )
            }
          >
            {minuteList.map(
              (m) => (
                <option key={m}>
                  {m}
                </option>
              )
            )}
          </select>

          <select
            value={startPeriod}
            onChange={(e) =>
              setStartPeriod(
                e.target.value
              )
            }
          >
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>

        <h3>End Time</h3>

        <div className="form-row">
          <select
            value={endHour}
            onChange={(e) =>
              setEndHour(
                e.target.value
              )
            }
          >
            {hoursList.map(
              (h) => (
                <option key={h}>
                  {h}
                </option>
              )
            )}
          </select>

          <select
            value={endMinute}
            onChange={(e) =>
              setEndMinute(
                e.target.value
              )
            }
          >
            {minuteList.map(
              (m) => (
                <option key={m}>
                  {m}
                </option>
              )
            )}
          </select>

          <select
            value={endPeriod}
            onChange={(e) =>
              setEndPeriod(
                e.target.value
              )
            }
          >
            <option>AM</option>
            <option>PM</option>
          </select>
        </div>

        <label>
          Rate Per Hour
          <input
            type="number"
            value={rate}
            onChange={(e) =>
              setRate(
                e.target.value
              )
            }
          />
        </label>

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

        <div className="work-summary">
          <p>
            <strong>
              Hours Worked:
            </strong>{" "}
            {hours}h {minutes}m
          </p>

          <p>
            <strong>
              Earnings:
            </strong>{" "}
            ₹{" "}
            {earnings.toLocaleString(
              "en-IN"
            )}
          </p>
        </div>

        <button
          type="submit"
          className="btn-primary"
        >
          Save Entry
        </button>
      </form>

      <div className="table-card">
        <h3>
          Work Timing History
        </h3>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Start</th>
                <th>End</th>
                <th>Hours</th>
                <th>Rate</th>
                <th>Earnings</th>
                <th>Note</th>
              </tr>
            </thead>

            <tbody>
              {entries.map(
                (entry) => (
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

                    <td>
                      {
                        entry.startTime
                      }
                    </td>

                    <td>
                      {
                        entry.endTime
                      }
                    </td>

                    <td>
                      {Number(
                        entry.hoursWorked
                      ).toFixed(2)}
                    </td>

                    <td>
                      ₹
                      {
                        entry.ratePerHour
                      }
                    </td>

                    <td>
                      ₹
                      {Number(
                        entry.earnings
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </td>

                    <td>
                      {entry.note ||
                        "-"}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}