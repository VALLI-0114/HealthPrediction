import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

/* Temporary static data
   🔜 Replace with backend API data later */
const data = [
  { name: "Normal", value: 420 },
  { name: "Anemia", value: 310 },
  { name: "PCOD", value: 180 },
  { name: "Anemia + PCOD", value: 90 },
];

const COLORS = ["#22c55e", "#f97316", "#ec4899", "#8b5cf6"];

export default function ClusterDistributionChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
