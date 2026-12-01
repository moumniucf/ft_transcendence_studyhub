"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader } from "./ui/card";
import { DashboardDto } from "@/lib/types";



export default function StudyHoursChart({dashboard}:{dashboard: DashboardDto}) {


  const data = [
    { name: "Study hours", value: dashboard.studying, color: "#615fff" },
    { name: "Remaining", value: dashboard.totalHours - dashboard.studying, color: "black" }];

  return (
    <Card className="w-full h-full rounded-3xl border border-zinc-200 shadow-sm bg-white">
      <CardHeader className="pb-0">
        <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">Daily Goal</h3>
        <p className="text-sm text-zinc-500">Hours studying out of {dashboard.totalHours}h</p>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 pt-4">
        {/* Donut chart */}
        <div className="relative w-full h-[220px] sm:h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="68%"
                outerRadius="92%"
                paddingAngle={3}
                cornerRadius={8}
                startAngle={90}
                endAngle={-270}
                stroke="none"
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => (value + " h")}
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #e4e4e7",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl sm:text-3xl font-bold text-zinc-900">
              {dashboard.studying}
              <span className="text-base sm:text-lg font-medium text-zinc-400"> / {dashboard.totalHours}h</span>
            </span>
            <span className="text-xs sm:text-sm text-zinc-500">
              {Math.round((dashboard.studying / dashboard.totalHours) * 100)}% completed
            </span>
          </div>
        </div>

        {/* Legend / key */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {data.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-2xl bg-zinc-50 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium text-zinc-700">{item.name}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-zinc-900">{item.value}h</p>
                <p className="text-xs text-zinc-700">
                  {Math.round((item.value / dashboard.totalHours) * 100)}%
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}