"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jun", processing: 750, latency: 400 },
  { month: "Jul", processing: 1500, latency: 700 },
  { month: "Aug", processing: 3000, latency: 1200 },
  { month: "Sep", processing: 1250, latency: 900 },
  { month: "Oct", processing: 3500, latency: 1500 },
  { month: "Nov", processing: 2500, latency: 1300 },
  { month: "Dec", processing: 4000, latency: 1800 },
];

export default function ThroughputChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm w-full h-full flex flex-col transition-shadow duration-200 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <h2 className="text-base sm:text-lg font-bold text-gray-900">
          Processing Throughput & Latency
        </h2>

        <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-2.5 rounded-full bg-[#1D5CE5]" />
            <span>Processing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-2.5 rounded-full bg-[#8D96A5]" />
            <span>Latency</span>
          </div>
        </div>
      </div>

      <div className="h-[240px] sm:h-[260px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="processingFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.04} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#F1F5F9"
              strokeDasharray="0"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              domain={[0, 4000]}
              ticks={[0, 1000, 2000, 3000, 4000]}
              tickFormatter={(value) => (value === 0 ? "0" : `${value / 1000}k`)}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05)",
              }}
            />

            <Area
              type="linear"
              dataKey="processing"
              stroke="#1D5CE5"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#processingFill)"
            />

            <Area
              type="linear"
              dataKey="latency"
              stroke="#8D96A5"
              strokeWidth={2.5}
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
