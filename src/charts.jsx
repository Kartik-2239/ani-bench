import { Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from "recharts";
import { useState, useEffect } from "react";

const colors = [
  "#FF5733", "#33FF57", "#3357FF", "#FF33A1", "#33FFF5", "#F5FF33", "#FF8633"
];

const data = [
  { name: "gpt-4.1", percentage: 62.28},
  { name: "gpt-4.1-mini", percentage: 41.1},
  { name: "gpt-4o", percentage: 63.14},
  { name: "gpt-4o-mini", percentage: 35.71},
  { name: "gpt-5", percentage: 47.14},
  { name: "gpt-5-mini", percentage: 41.17},
  { name: "o3", percentage: 68.57},
];



export default function Charts() {
  return (
    <ResponsiveContainer width="80%" height={400}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" angle={-0} label={{display: "none"}}/>
        <YAxis label={{ value: "success rate", angle: -90, position: "insideLeft" }}/>
        <Bar dataKey="percentage">
            <LabelList dataKey="percentage" position="top" />
            {/* <LabelList dataKey="percentage" position="top"/> */}
            {data.map((entry, index) => (
                <Cell 
                key={`cell-${index}`} 
                fill={colors[index % colors.length]} 
                />
            ))}
        </Bar>

        <Tooltip
          cursor={{ opacity: 0.2 }}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div
                  style={{
                    background: "white",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    padding: "8px",
                  }}
                >
                  <p style={{ margin: 0, fontWeight: "bold", color: "black" }}>
                    {payload[0].payload.name}
                  </p>
                  <p style={{ margin: 0, color: "black" }}>
                    Success rate: {payload[0].value}%
                  </p>
                </div>
              );
            }
            return null;
          }}
        />


      </BarChart>
    </ResponsiveContainer>
  );
}
