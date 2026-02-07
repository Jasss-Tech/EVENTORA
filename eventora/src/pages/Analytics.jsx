import { useEffect, useState } from "react";
import api from "../services/api";
import PageTransition from "../components/PageTransition";

import "../Pages_Stylesheet/Analytics.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#16a34a", "#2563eb", "#dc2626", "#f59e0b", "#7c3aed"];

const Analytics = () => {
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");

  const [aiRevenue, setAiRevenue] = useState("");
  const [aiExpense, setAiExpense] = useState("");
  const [prediction, setPrediction] = useState(null);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const res = await api.get("/stats/summary", {
          params: {
            year: year || undefined,
            month: month || undefined,
          },
        });
        setData(res.data);
      } catch {
        setError("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [year, month]);

  const handleAiPrediction = async () => {
    try {
      const res = await api.post("/ai/predict-profit", {
        revenue: aiRevenue,
        expense: aiExpense,
      });
      setPrediction(res.data);
    } catch {
      alert("AI prediction failed");
    }
  };

  if (loading) return <p className="status">Loading analytics…</p>;
  if (error) return <p className="status error">{error}</p>;
  if (!data) return null;

  return (
    <PageTransition>
      <div className="analytics-page analytics-bg">
        {/* HEADER */}
        <div className="analytics-header">
          <h1>📊 Analytics Dashboard</h1>

          <div className="filters">
            <select value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">All Years</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
            </select>

            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="">All Months</option>
              <option value="1">Jan</option>
              <option value="2">Feb</option>
              <option value="3">Mar</option>
              <option value="4">Apr</option>
              <option value="5">May</option>
              <option value="6">Jun</option>
            </select>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="kpi-grid">
          <KPI title="Total Events" value={data.totalEvents} />
          <KPI title="Revenue" value={`₹${data.totalRevenue}`} />
          <KPI title="Expense" value={`₹${data.totalExpense}`} />
          <KPI title="Profit" value={`₹${data.totalProfit}`} highlight />
        </div>

        {/* CHARTS */}
        <div className="chart-grid">
          <Card title="📈 Monthly Profit Trend">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={data.monthlyProfit}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line dataKey="profit" stroke="#16a34a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card title="📊 Revenue vs Expense">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.eventBreakdown}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="revenue" fill="#2563eb" />
                <Bar dataKey="expense" fill="#dc2626" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* INSIGHTS */}
        <div className="chart-grid">
          <Card title="🥧 Profit Share by Event">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={data.topEvents}
                  dataKey="profit"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {data.topEvents.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card title="🤖 AI Profit Prediction">
            <div className="ai-box">
              <input
                type="number"
                placeholder="Expected Revenue"
                value={aiRevenue}
                onChange={(e) => setAiRevenue(e.target.value)}
              />
              <input
                type="number"
                placeholder="Expected Expense"
                value={aiExpense}
                onChange={(e) => setAiExpense(e.target.value)}
              />
              <button onClick={handleAiPrediction}>Predict</button>

              {prediction && (
                <div className="ai-result">
                  <p><strong>Profit:</strong> ₹{prediction.predictedProfit}</p>
                  <p><strong>Confidence:</strong> {prediction.confidence}</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
};

/* ---------- REUSABLE COMPONENTS ---------- */

const KPI = ({ title, value, highlight }) => (
  <div className={`kpi-card ${highlight ? "highlight" : ""}`}>
    <span>{title}</span>
    <h3>{value}</h3>
  </div>
);

const Card = ({ title, children }) => (
  <div className="card elevated">
    <h3>{title}</h3>
    {children}
  </div>
);

export default Analytics;
