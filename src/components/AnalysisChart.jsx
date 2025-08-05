
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#28a745', '#dc3545'];

export default function AnalysisChart({ matchPercentage }) {
  const data = [
    { name: 'Matched', value: matchPercentage },
    { name: 'Unmatched', value: 100 - matchPercentage },
  ];

  return (
    <div className="chart-wrapper">
      <h3>Job Match Overview</h3>
      <PieChart width={300} height={200}>
        <Pie
          data={data}
          cx={150}
          cy={100}
          innerRadius={40}
          outerRadius={60}
          dataKey="value"
          label
        >
          {data.map((entry, i) => (
            <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
