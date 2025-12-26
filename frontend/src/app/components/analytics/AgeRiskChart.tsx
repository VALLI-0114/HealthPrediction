import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* Sample AI-generated analytics
   🔜 Replace with real clustered backend data */
const data = [
  { age: 13, risk: 18 },
  { age: 14, risk: 22 },
  { age: 15, risk: 30 },
  { age: 16, risk: 38 },
  { age: 17, risk: 47 },
  { age: 18, risk: 55 },
  { age: 19, risk: 63 },
];

export default function AgeRiskChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="age"
            label={{ value: "Age (years)", position: "insideBottom", offset: -5 }}
          />
          <YAxis
            label={{ value: "Risk Score (%)", angle: -90, position: "insideLeft" }}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="risk"
            stroke="#8b5cf6"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
