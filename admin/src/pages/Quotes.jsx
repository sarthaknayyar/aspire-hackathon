import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  CartesianGrid,
} from "recharts";
import { BarChart3, PieChart as PieIcon, TrendingUp, Cpu } from "lucide-react";

const AdminDashboard = () => {
  const [total, setTotal] = useState(0);
  const [pendingGrievances, setPendingGrievances] = useState(0);
  const [closedGrievances, setClosedGrievances] = useState(0);
  const [spam, setSpam] = useState(0);
  const colors = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#6B7280", "#D946EF"];

  useEffect(() => {
    const fetchGrievances = async () => {
      try {
        const response = await fetch(
          "https://aspire-hackathon.onrender.com/grievance/allGrievances",
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );

        if (response.ok) {
          const data = await response.json();
          const list = Array.isArray(data) ? data : [];

          const totalCount = list.length;
          const pending = list.filter(
            (g) =>
              g.currentStatus !== "Resolution Provided" &&
              g.currentStatus !== "Rejected" &&
              g.currentStatus !== "Under Review"
          ).length;
          const closed = list.filter(
            (g) =>
              g.currentStatus === "Resolution Provided" ||
              g.currentStatus === "Rejected"
          ).length;
          const spamCount = list.filter((g) => g.isSpam).length;

          setSpam(spamCount);
          setTotal(totalCount);
          setPendingGrievances(pending);
          setClosedGrievances(closed);
        } else {
          console.error("Error fetching grievances:", response.statusText);
        }
      } catch (error) {
        console.error("Network error:", error);
      }
    };

    fetchGrievances();
  }, []);

  const barData = [
    { name: "Pending", value: pendingGrievances },
    { name: "Resolved", value: closedGrievances },
    {
      name: "Under Review",
      value: Math.max(0, total - pendingGrievances - closedGrievances),
    },
    { name: "Spam", value: spam },
  ];

  const pieData = [
    { name: "Public Safety", value: 80 },
    { name: "Water Supply", value: 60 },
    { name: "Electricity", value: 50 },
    { name: "Infrastructure", value: 45 },
    { name: "Health Issues", value: 40 },
    { name: "Others", value: 30 },
  ];

  const lineData = [
    { name: "Jan", value: 120 },
    { name: "Feb", value: 95 },
    { name: "Mar", value: 150 },
    { name: "Apr", value: 180 },
    { name: "May", value: 210 },
    { name: "Jun", value: 230 },
    { name: "Jul", value: 250 },
    { name: "Aug", value: 270 },
  ];

  const scatterData = [
    { x: 5, y: 40 },
    { x: 10, y: 90 },
    { x: 15, y: 150 },
    { x: 20, y: 200 },
    { x: 25, y: 250 },
    { x: 30, y: 270 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-green-700 mb-1">
          Analytics &amp; Telemetry
        </p>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Insights</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grievance Status Overview */}
        <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">
              Grievance Status Overview
            </h3>
            <BarChart3 size={18} className="text-indigo-600" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4B5563" }} />
              <YAxis tick={{ fontSize: 12, fill: "#4B5563" }} />
              <Tooltip />
              <Bar dataKey="value" fill="#4F46E5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Grievance Categories Breakdown */}
        <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">
              Grievance Categories
            </h3>
            <PieIcon size={18} className="text-emerald-600" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={96}
                label={({ name, percent }) =>
                  `${name} (${(percent * 100).toFixed(0)}%)`
                }
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={colors[index % colors.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} cases`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Grievance Trends */}
        <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">
              Monthly Grievance Trends
            </h3>
            <TrendingUp size={18} className="text-emerald-600" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4B5563" }} />
              <YAxis tick={{ fontSize: 12, fill: "#4B5563" }} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#10B981"
                strokeWidth={2.5}
                dot={{ r: 3.5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Resolution Efficiency */}
        <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <h3 className="text-base font-bold text-gray-800">
              AI Resolution Efficiency
            </h3>
            <Cpu size={18} className="text-red-500" />
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                type="number"
                dataKey="x"
                name="Days Taken"
                tick={{ fontSize: 12, fill: "#4B5563" }}
              />
              <YAxis
                type="number"
                dataKey="y"
                name="Resolved Cases"
                tick={{ fontSize: 12, fill: "#4B5563" }}
              />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={scatterData} fill="#EF4444" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
