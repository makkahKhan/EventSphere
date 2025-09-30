import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const API_BASE = "http://localhost:2000";

export default function Main() {
  const [stats, setStats] = useState({ expos: 0, schedules: 0, exhibitors: 0, booths: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [containerWidth, setContainerWidth] = useState(600); // dynamic width
  const chartRef = useRef(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [exposRes, schedulesRes, exhibitorsRes, boothsRes] = await Promise.all([
          axios.get(`${API_BASE}/api/expos`),
          axios.get(`${API_BASE}/api/schedules`),
          axios.get(`${API_BASE}/api/users?role=exhibitor`),
          axios.get(`${API_BASE}/api/booths/count`),
        ]);

        setStats({
          expos: Array.isArray(exposRes.data) ? exposRes.data.length : exposRes.data.count || 0,
          schedules: Array.isArray(schedulesRes.data) ? schedulesRes.data.length : schedulesRes.data.count || 0,
          exhibitors: exhibitorsRes.data && Array.isArray(exhibitorsRes.data.users)
            ? exhibitorsRes.data.users.length
            : (exhibitorsRes.data.count || 0),
          booths: boothsRes.data && (boothsRes.data.count ?? boothsRes.data) || 0,
        });
      } catch (err) {
        console.error("Error fetching stats", err);
        setError("Could not load stats. Showing sample data.");
        setStats({ expos: 8, schedules: 12, exhibitors: 5, booths: 20 });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Track container width
  useEffect(() => {
    const handleResize = () => {
      if (chartRef.current) {
        setContainerWidth(chartRef.current.offsetWidth);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Chart Data
  const labels = ["Expos", "Schedules", "Exhibitors", "Booths"];
  const values = [stats.expos, stats.schedules, stats.exhibitors, stats.booths];

  const height = 260;
  const padding = 40;
  const barGap = 16;
  const max = Math.max(...values, 1);
  const barWidth = (containerWidth - padding * 2 - barGap * (values.length - 1)) / values.length;
  const colors = ["#ef4444", "#16a34a", "#7c3aed", "#2563eb"];

  return (
    <div className="px-4 sm:px-6 py-6 max-w-7xl mx-auto space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Expos", value: stats.expos, color: "bg-red-500" },
          { label: "Total Schedules", value: stats.schedules, color: "bg-green-600" },
          { label: "Total Exhibitors", value: stats.exhibitors, color: "bg-purple-600" },
          { label: "Total Booths", value: stats.booths, color: "bg-blue-600" },
        ].map((item, i) => (
          <div
            key={i}
            className={`${item.color} shadow-xl rounded-2xl p-6 text-center text-white transform transition hover:scale-105 hover:shadow-2xl`}
          >
            <h3 className="text-lg font-medium">{item.label}</h3>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Chart Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
          <h4 className="text-xl font-semibold text-gray-800">📊 Overview</h4>
          <div
            className={`text-sm px-3 py-1 rounded-full ${
              error ? "bg-red-100 text-red-600" : "bg-green-100 text-green-700"
            }`}
          >
            {loading ? "Loading..." : error ? error : "Live data"}
          </div>
        </div>

        <div ref={chartRef} className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${containerWidth} ${height}`}
            width="100%"
            height={height}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* axes */}
            <line x1={padding} y1={height - padding} x2={containerWidth - padding} y2={height - padding} stroke="#e2e8f0" />
            <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#e2e8f0" />

            {/* grid lines + labels */}
            {Array.from({ length: 4 }).map((_, i) => {
              const yVal = (i + 1) / 4;
              const y = padding + (1 - yVal) * (height - padding * 2);
              const valueLabel = Math.round(max * yVal);
              return (
                <g key={i}>
                  <line x1={padding} y1={y} x2={containerWidth - padding} y2={y} stroke="#f1f5f9" />
                  <text x={8} y={y + 4} fontSize={11} fill="#94a3b8">
                    {valueLabel}
                  </text>
                </g>
              );
            })}

            {/* bars */}
            {values.map((v, idx) => {
              const x = padding + idx * (barWidth + barGap);
              const barHeight = (v / max) * (height - padding * 2);
              const y = height - padding - barHeight;

              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={10}
                    ry={10}
                    fill={colors[idx % colors.length]}
                    className="transition-all duration-500 hover:opacity-80"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={y - 8}
                    fontSize={12}
                    textAnchor="middle"
                    fill="#1e293b"
                    fontWeight={700}
                  >
                    {v}
                  </text>
                  <text
                    x={x + barWidth / 2}
                    y={height - padding + 20}
                    fontSize={12}
                    textAnchor="middle"
                    fill="#475569"
                  >
                    {labels[idx]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
