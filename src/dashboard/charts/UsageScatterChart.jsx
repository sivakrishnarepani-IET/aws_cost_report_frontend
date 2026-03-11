import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const UsageScatterChart = ({ chartData, formatTime }) => {

  return (
    <div style={{ width: "100%", height: 400, marginTop: 30 }}>
      <ResponsiveContainer>
        <ScatterChart>
          <CartesianGrid />

          <XAxis
            type="number"
            dataKey="time"
            domain={[0, 1440]}
            tickFormatter={formatTime}
            label={{ value: "24hr Time →", }}
          />

          <YAxis
            type="number"
            dataKey="usage"
            label={{
              value: "Usage",
              angle: -90,
              position: "insideLeft"
            }}
          />

          <Tooltip
            formatter={(value, name) => {
              if (name === "time") return [formatTime(value), "Time"];
              return [value, name];
            }}
            labelFormatter={(label, payload) => {
              if (payload?.length) {
                const time = payload[0].payload.time;
                return `Time: ${formatTime(time)}`;
              }
              return "";
            }}
          />

          <Scatter data={chartData} fill="#007bff" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsageScatterChart;