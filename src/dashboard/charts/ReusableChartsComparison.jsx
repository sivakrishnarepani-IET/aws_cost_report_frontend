import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const ReusableChartComparison = ({
  data,
  xKey = "region",
  yKey = "cost",
  title = "Region Cost Comparison"
}) => {
  if (!data || data.length === 0) {
    return <p>No data available</p>;
  }

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>

      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey={xKey}
            angle={-90}
            textAnchor="end"
            height={70}
          />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey={yKey}
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReusableChartComparison;