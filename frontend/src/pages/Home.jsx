import React, { useEffect, useState } from "react";
import api from "../api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const categories = [
  { name: "JCB Profit", color: "#16a34a", icon: "💰" },
  { name: "JCB Investment", color: "#2563eb", icon: "🏗️" },
  { name: "Labour Investment", color: "#ea580c", icon: "👷" },
  { name: "Work Timing", color: "#9333ea", icon: "⏱️" },
  { name: "Money Lent", color: "#059669", icon: "📤" },
  { name: "Money Borrowed", color: "#dc2626", icon: "📥" },
];

export default function Home() {
  const [totals, setTotals] = useState({});
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.get("/entries");
        const all = res.data;

        const sums = {};
        categories.forEach((c) => (sums[c.name] = 0));

        const today = new Date()
          .toISOString()
          .slice(0, 10);

        all.forEach((e) => {
          const entryDate = new Date(e.date)
            .toISOString()
            .slice(0, 10);

          if (entryDate !== today) return;

          if (e.category === "Work Timing") {
            sums[e.category] =
              (sums[e.category] || 0) +
              Number(e.earnings || 0);
          } else {
            sums[e.category] =
              (sums[e.category] || 0) +
              Number(e.amount || 0);
          }
        });

        setTotals(sums);

        setRecent(
          all
            .sort(
              (a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
            )
            .slice(0, 10)
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const barData = categories.map((c) => ({
    name: c.name,
    value: totals[c.name] || 0,
    fill: c.color,
  }));

  const pieData = barData.filter(
    (d) => d.value > 0
  );

  return (
    <div className="page-container">
      <h1 className="page-title">
        📊 Dashboard (Today)
      </h1>

      <div className="cards-grid">
        {categories.map((c) => (
          <div
            className="stat-card"
            key={c.name}
            style={{
              "--accent": c.color,
            }}
          >
            <div className="stat-icon">
              {c.icon}
            </div>

            <div>
              <p className="stat-label">
                {c.name}
              </p>

              <p className="stat-value">
                {loading
                  ? "..."
                  : (
                      totals[c.name] || 0
                    ).toLocaleString(
                      "en-IN"
                    )}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Today's Totals</h3>

          <ResponsiveContainer
            width="100%"
            height={280}
          >
            <BarChart data={barData}>
              <CartesianGrid
                strokeDasharray="3 3"
                opacity={0.2}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
              />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Distribution</h3>

          {pieData.length === 0 ? (
            <p className="muted">
              No data available.
            </p>
          ) : (
            <ResponsiveContainer
              width="100%"
              height={280}
            >
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {pieData.map(
                    (entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.fill}
                      />
                    )
                  )}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="table-card">
        <h3
          style={{
            marginBottom: "12px",
          }}
        >
          Recent Entries
        </h3>

        {recent.length === 0 ? (
          <p className="muted">
            No entries found.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Note</th>
              </tr>
            </thead>

            <tbody>
              {recent.map((e) => (
                <tr key={e._id}>
                  <td>{e.category}</td>

                  <td>
                    {new Date(
                      e.date
                    ).toLocaleDateString(
                      "en-IN"
                    )}
                  </td>

                  <td>
                    {e.category ===
                    "Work Timing"
                      ? Number(
                          e.earnings || 0
                        ).toLocaleString(
                          "en-IN"
                        )
                      : Number(
                          e.amount || 0
                        ).toLocaleString(
                          "en-IN"
                        )}
                  </td>

                  <td>
                    {e.note || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

