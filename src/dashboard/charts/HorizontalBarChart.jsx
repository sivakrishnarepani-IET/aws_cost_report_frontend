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

const HorizontalBarChart = ({
  data,
  xKey = "cost",
  yKey = "region",
  title = "Region Cost Comparison"
}) => {

  if (!data || data.length === 0) {
    return <p>No data available</p>;
  }

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h3>{title}</h3>

      <ResponsiveContainer>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 20, right: 30, left: 50, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          {/* cost axis */}
          <XAxis type="number" />

          {/* region axis */}
          <YAxis
            type="category"
            dataKey={yKey}
            width={150}
          />

          <Tooltip />

          <Bar
            dataKey={xKey}
            radius={[0, 6, 6, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HorizontalBarChart;
