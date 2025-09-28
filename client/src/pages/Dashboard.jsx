import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

// Card Component
const Card = ({ title, value, color, icon, trend }) => (
  <div
    className={`bg-gradient-to-r ${color} rounded-lg shadow-lg p-4 lg:p-6 text-white relative overflow-hidden h-full min-h-[120px] flex flex-col justify-between`}
  >
    <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 opacity-20">
      <div className="text-4xl lg:text-6xl">{icon}</div>
    </div>
    <div className="relative z-10 flex-1">
      <h3 className="text-xs lg:text-sm font-medium opacity-90 mb-1">
        {title}
      </h3>
      <p className="text-lg lg:text-2xl font-bold mb-2">{value}</p>
      {trend && (
        <p className="text-xs lg:text-sm opacity-90">
          <span
            className={
              trend.direction === "up" ? "text-green-200" : "text-red-200"
            }
          >
            {trend.direction === "up" ? "↗" : "↘"} {trend.value}
          </span>
          <span className="ml-1">vs last month</span>
        </p>
      )}
    </div>
  </div>
);

export default function Dashboard() {
  const [chartPeriod, setChartPeriod] = useState("monthly");

  const violations = [
    {
      id: "V001",
      type: "Helmet Violation",
      location: "Main St & Oak Ave",
      time: "2024-07-26 10:30 AM",
      date: "2024-01-15",
      severity: "Medium",
    },
    {
      id: "V002",
      type: "Red Light",
      location: "Elm St & Pine Dr",
      time: "2024-07-26 09:15 AM",
      date: "2024-02-12",
      severity: "High",
    },
    {
      id: "V003",
      type: "Triple Riding",
      location: "123 Market St",
      time: "2024-07-25 04:00 PM",
      date: "2024-03-20",
      severity: "Medium",
    },
    {
      id: "V004",
      type: "Helmet Violation",
      location: "5th Ave & Main St",
      time: "2024-07-25 11:00 AM",
      date: "2024-03-25",
      severity: "Low",
    },
    {
      id: "V005",
      type: "Speeding",
      location: "Oak Rd & Pine St",
      time: "2024-07-24 02:30 PM",
      date: "2024-05-10",
      severity: "High",
    },
    {
      id: "V006",
      type: "Helmet Violation",
      location: "7th St & Elm Rd",
      time: "2024-07-24 01:00 PM",
      date: "2024-05-22",
      severity: "Medium",
    },
    {
      id: "V007",
      type: "Red Light",
      location: "Main St & Oak Ave",
      time: "2024-07-25 03:15 PM",
      date: "2024-08-05",
      severity: "High",
    },
    {
      id: "V008",
      type: "Speeding",
      location: "Pine Dr & Oak Rd",
      time: "2024-07-25 05:45 PM",
      date: "2024-09-18",
      severity: "High",
    },
    {
      id: "V009",
      type: "Wrong Way",
      location: "Central Plaza",
      time: "2024-07-23 08:45 AM",
      date: "2024-06-15",
      severity: "Medium",
    },
    {
      id: "V010",
      type: "No License",
      location: "Highway 101",
      time: "2024-07-22 12:20 PM",
      date: "2024-07-08",
      severity: "High",
    },
  ];

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Chart data for line chart with more realistic random data
  const chartData = monthNames.map((month, index) => {
    return {
      month,
      Speeding: Math.floor(Math.random() * 15) + 5, // Random between 5-20
      "Red Light": Math.floor(Math.random() * 12) + 3, // Random between 3-15
      "Triple Riding": Math.floor(Math.random() * 8) + 2, // Random between 2-10
      "Helmet Violation": Math.floor(Math.random() * 18) + 8, // Random between 8-26
      "Wrong Way": Math.floor(Math.random() * 6) + 1, // Random between 1-7
      "No License": Math.floor(Math.random() * 10) + 3, // Random between 3-13
    };
  });

  // Violation types distribution for pie chart
  const violationTypes = violations.reduce((acc, v) => {
    acc[v.type] = (acc[v.type] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(violationTypes).map(([type, count]) => ({
    name: type,
    value: count,
  }));

  const pieColors = [
    "#3b82f6",
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#8b5cf6",
    "#f97316",
  ];

  // Hourly violations data
  const hourlyData = [
    { hour: "06:00", violations: 5 },
    { hour: "08:00", violations: 15 },
    { hour: "10:00", violations: 12 },
    { hour: "12:00", violations: 20 },
    { hour: "14:00", violations: 18 },
    { hour: "16:00", violations: 25 },
    { hour: "18:00", violations: 30 },
    { hour: "20:00", violations: 22 },
    { hour: "22:00", violations: 8 },
  ];

  // Location-wise violations
  const locationData = [
    { location: "Main St & Oak Ave", count: 15 },
    { location: "Elm St & Pine Dr", count: 12 },
    { location: "Highway 101", count: 20 },
    { location: "Central Plaza", count: 8 },
    { location: "Market Street", count: 10 },
  ];

  // Severity distribution
  const severityData = violations.reduce((acc, v) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {});

  const severityChartData = Object.entries(severityData).map(
    ([severity, count]) => ({
      severity,
      count,
    })
  );

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "High":
        return "#ef4444";
      case "Medium":
        return "#f59e0b";
      case "Low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="w-full max-w-full mx-auto space-y-4 lg:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
            Traffic Violations Dashboard
          </h1>
          <div className="text-sm text-gray-600 bg-white px-3 py-2 rounded-lg shadow whitespace-nowrap">
            Last updated: {new Date().toLocaleString()}
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <Card
            title="Traffic Flow"
            value="8,540 Vehicles"
            color="from-indigo-500 to-blue-500"
            icon="🚗"
            trend={{ direction: "up", value: "+12%" }}
          />
          <Card
            title="Active Cameras"
            value="24 Cameras"
            color="from-green-500 to-emerald-500"
            icon="📹"
            trend={{ direction: "up", value: "+2" }}
          />
          <Card
            title="Violations Today"
            value="74 Incidents"
            color="from-red-500 to-pink-500"
            icon="⚠️"
            trend={{ direction: "down", value: "-8%" }}
          />
          <Card
            title="Revenue Generated"
            value="₹2,45,600"
            color="from-purple-500 to-indigo-500"
            icon="💰"
            trend={{ direction: "up", value: "+15%" }}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Line Chart */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">
                Monthly Violations Trend
              </h3>
              <div className="space-x-2 text-sm">
                <button
                  className={`px-3 py-1 rounded ${
                    chartPeriod === "monthly"
                      ? "bg-red-500 text-white"
                      : "border border-gray-300 text-gray-700"
                  }`}
                  onClick={() => setChartPeriod("monthly")}
                >
                  Monthly
                </button>
                <button
                  className={`px-3 py-1 rounded ${
                    chartPeriod === "yearly"
                      ? "bg-red-500 text-white"
                      : "border border-gray-300 text-gray-700"
                  }`}
                  onClick={() => setChartPeriod("yearly")}
                >
                  Yearly
                </button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
              >
                <CartesianGrid stroke="#f1f5f9" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend verticalAlign="top" height={36} />
                <Line
                  type="monotone"
                  dataKey="Speeding"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Red Light"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Triple Riding"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Helmet Violation"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Violation Types Distribution
            </h3>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={pieColors[index % pieColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hourly Area Chart */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Hourly Violations Pattern
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart
                data={hourlyData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="violations"
                  stroke="#8b5cf6"
                  fill="url(#colorViolations)"
                />
                <defs>
                  <linearGradient
                    id="colorViolations"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.2} />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Location Bar Chart */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Top Violation Locations
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={locationData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="location" tick={{ fontSize: 10 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Severity Distribution */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Severity Distribution
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={severityChartData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" />
                <YAxis dataKey="severity" type="category" />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill={(entry) => getSeverityColor(entry.severity)}
                >
                  {severityChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getSeverityColor(entry.severity)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Stats */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Quick Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {violations.length}
                </div>
                <div className="text-sm text-gray-600">Total Violations</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {violations.filter((v) => v.severity === "High").length}
                </div>
                <div className="text-sm text-gray-600">High Priority</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  ₹{(violations.length * 500).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Potential Revenue</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">85%</div>
                <div className="text-sm text-gray-600">Processing Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Violations Table */}
        <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Recent Violations
          </h3>
          <table className="w-full text-sm">
            <thead className="text-left text-gray-600 bg-gray-50">
              <tr>
                <th className="pb-3 pt-3 px-4 font-semibold">Violation ID</th>
                <th className="pb-3 pt-3 px-4 font-semibold">Type</th>
                <th className="pb-3 pt-3 px-4 font-semibold">Location</th>
                <th className="pb-3 pt-3 px-4 font-semibold">Timestamp</th>
                <th className="pb-3 pt-3 px-4 font-semibold">Severity</th>
                <th className="pb-3 pt-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {violations.slice(0, 8).map((v) => (
                <tr
                  key={v.id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-blue-600">
                    {v.id}
                  </td>
                  <td className="py-3 px-4">{v.type}</td>
                  <td className="py-3 px-4 text-gray-600">{v.location}</td>
                  <td className="py-3 px-4 text-gray-600">{v.time}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        v.severity === "High"
                          ? "bg-red-100 text-red-800"
                          : v.severity === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {v.severity}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      Pending
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
