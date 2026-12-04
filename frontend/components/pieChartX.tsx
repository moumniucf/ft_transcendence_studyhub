"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader } from "./ui/card";
import { DashboardDto } from "@/lib/types";

// { name: "Remaining", value: dashboard.totalHours - dashboard.studying, color: "black" }

export default function StudyHoursChart({ dashboard }: { dashboard: DashboardDto }) {


  const data = [
    { name: "Study hours", value: dashboard.studying, color: "#615fff" }];

  return (
    <Card className="w-full h-full rounded-3xl border border-zinc-200 shadow-sm bg-white">
      <CardHeader className="pb-0">
        <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">Daily Logtime</h3>
        <p className="text-sm text-zinc-500">Hours studying out of {dashboard.totalHours}h</p>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 pt-4">
        {/* Donut chart */}
        <div className="relative w-full h-[220px] sm:h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius="68%" outerRadius="92%" paddingAngle={3} cornerRadius={8} startAngle={90} endAngle={-270} stroke="none"
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => (value + " h")}
                contentStyle={{
                  borderRadius: 12, border: "1px solid #e4e4e7", boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl sm:text-3xl font-bold text-zinc-900">
              {dashboard.studying}
              <span className="text-base sm:text-lg font-medium text-zinc-400"> / {24}h</span>
            </span>
            <span className="text-xs sm:text-sm text-zinc-500">
              {Math.round((dashboard.studying / dashboard.totalHours) * 100)}% completed
            </span>
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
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
                {/* <p className="text-xs text-zinc-700">
                  {Math.round((item.value / dashboard.totalHours) * 100)}%
                </p> */}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
// "use client";

// import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
// import { Card, CardContent, CardHeader } from "./ui/card";
// import { DashboardDto } from "@/lib/types";
// import { Clock } from "lucide-react";

// export default function StudyHoursChart({ dashboard }: { dashboard: DashboardDto }) {
//   const dailyGoal = 24;
//   const studying = Math.min(Number(dashboard?.studying) || 0, dailyGoal);
//   const remaining = Math.max(dailyGoal - studying, 0);
//   const percentage = Math.round((studying / dailyGoal) * 100);

//   // Pie data: kat-qsem 24h l-studying (3h) w remaining (21h)
//   const pieData =
//     studying === 0
//       ? [{ name: "Remaining", value: dailyGoal, color: "#f4f4f5" }]
//       : [
//           { name: "Study hours", value: studying, color: "#615fff" },
//           { name: "Remaining", value: remaining, color: "#f4f4f5" },
//         ];

//   return (
//     <Card className="w-full h-full rounded-3xl border border-zinc-200 shadow-sm bg-white flex flex-col justify-between">
//       <CardHeader className="pb-0">
//         <h3 className="text-lg sm:text-xl font-semibold text-zinc-900">Daily Logtime</h3>
//         <p className="text-sm text-zinc-500">Hours studying out of {dailyGoal}h</p>
//       </CardHeader>

//       <CardContent className="flex flex-col gap-6 pt-4">
//         {/* Donut chart (3 / 24) */}
//         <div className="relative w-full h-[220px] sm:h-[260px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={pieData}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 innerRadius="68%"
//                 outerRadius="92%"
//                 paddingAngle={studying > 0 && remaining > 0 ? 3 : 0}
//                 cornerRadius={8}
//                 startAngle={90}
//                 endAngle={-270}
//                 stroke="none"
//               >
//                 {pieData.map((item) => (
//                   <Cell key={item.name} fill={item.color} />
//                 ))}
//               </Pie>

//               {studying > 0 && (
//                 <Tooltip
//                   formatter={(value, name) =>
//                     name === "Study hours" ? [`${value}h / ${dailyGoal}h`, name] : null
//                   }
//                   contentStyle={{
//                     borderRadius: 12,
//                     border: "1px solid #e4e4e7",
//                     boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
//                   }}
//                 />
//               )}
//             </PieChart>
//           </ResponsiveContainer>

//           {/* Center label: 3 / 24h */}
//           <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
//             <span className="text-2xl sm:text-3xl font-bold text-zinc-900">
//               {studying}
//               <span className="text-base sm:text-lg font-medium text-zinc-400"> / {dailyGoal}h</span>
//             </span>
//             <span className="text-xs sm:text-sm text-zinc-500 mt-0.5">
//               {percentage}% of day
//             </span>
//           </div>
//         </div>

//         {/* Modern & Clean Study Hours Card l-teht */}
//         <div className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50/80 px-4 py-3.5">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#615fff]">
//               <Clock className="h-4 w-4" strokeWidth={2} />
//             </div>
//             <div>
//               <p className="text-sm font-semibold text-zinc-900">Study hours</p>
//               <p className="text-xs text-zinc-500">Logged today</p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2.5">
//             <span className="text-base font-bold text-zinc-900">{studying}h</span>
//             <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-[#615fff]">
//               {percentage}%
//             </span>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }