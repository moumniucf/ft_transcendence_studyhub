// "use client";
// import {ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, PieChart, Pie} from 'recharts'
// import { Card, CardContent} from '../../../components/ui/card'
// import StaticCard from '../../../components/staticCard'
// import StudyHoursChart from '../../../components/pieChartX'
// import { API } from '@/lib/getAPI';


// const chartData = [
//   { day: "Mon", hours: 24 },
//   { day: "Tue", hours: 5 },
//   { day: "Wed", hours: 6 },
//   { day: "Thu", hours: 12 },
//   { day: "Fri", hours: 7 },
//   { day: "Sat", hours: 23 },
//   { day: "Sun", hours: 1 }
// ];

// export default async function Dashboard() {
//   // const response = await API<any>("dashboard", "GET");
//   // console.log(response);
//   return (
//     <div className="">
//       <div className="lg:w-9/9">
//         <StaticCard />
//       </div>
//       <div className="fixed bottom-0 left-70 h-[800] w-[1050] py-15">
//         <Card className="sm:h-175 w-3/4 rounded-4x">
//         <div>
//           <span className="text-3xl text-black left-7 mx-7">Study Activity</span> <br />
//           <span className="text-2xl mx-7 text-zinc-500">Hours studied per day this week</span>
//         </div>
//           <CardContent className="w-full h-full">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }} className="">
//                 <defs>
//                   <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="#615fff" stopOpacity={0.4} />
//                     <stop offset="100%" stopColor="#615fff" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>
//                 <XAxis dataKey="day" axisLine tickLine={false}  tick={{fill:"#615fff" ,fontSize:"15px"}}/>
//                 <YAxis axisLine tickLine={false} domain={[0,24]} tick={{fill:"#615fff", fontSize:"15px"}}/>
//                 <Tooltip contentStyle={{width:"85px", height:"60px", color:"#b06cf7"}}/>
//                 <Area type="monotone" dataKey="hours" fill="url(#studyGradient)" stroke="#4300e6" strokeWidth="2px" dot={{color:"red", fill:"#615fff", strokeWidth:"4px"}} />
//               </AreaChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>
//       </div>
//       <div className="w-fit fixed sm:right-11 bottom-0 py-20">
//         <StudyHoursChart/>
//       </div>
//     </div>
//   );
// }

"use client";

import { ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid } from "recharts";
import { Card, CardContent } from "../../../components/ui/card";
import StaticCard from "../../../components/staticCard";
import StudyHoursChart from "../../../components/pieChartX";
import { API } from "@/lib/getAPI";

const chartData = [
  { day: "Mon", hours: 9 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 6 },
  { day: "Thu", hours: 12 },
  { day: "Fri", hours: 7 },
  { day: "Sat", hours: 2 },
  { day: "Sun", hours: 19 },
];

const total = chartData.reduce((sum, d) => sum + d.hours, 0);
const average = Math.round(total / chartData.length);

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-lg">
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="text-sm font-semibold text-indigo-600">{payload[0].value} hours</p>
    </div>
  );
}

export default async function Dashboard() {
  // const response = await API<any>("dashboard", "GET");
  // const chartData = response.ok ? response.data : [];
  // console.log(response);
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 p-4 sm:gap-6 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">Dashboard</h1>
        </div>
      <section className="w-full">
        <StaticCard />
      </section>

      <section className="grid w-full grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-3">
        <Card className="w-full rounded-3xl border border-zinc-200 bg-white shadow-sm xl:col-span-2">
          <CardContent className="flex h-full flex-col gap-6 p-4 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900 sm:text-2xl">Study Activity</h2>
                <p className="text-sm text-zinc-500 sm:text-base">Hours studied per day this week</p>
              </div>

              <div className="flex gap-3">
                <div className="rounded-2xl bg-indigo-50 px-4 py-2">
                  <p className="text-xs text-indigo-400">Total</p>
                  <p className="text-base font-semibold text-indigo-700">{total}h</p>
                </div>
                <div className="rounded-2xl bg-zinc-50 px-4 py-2">
                  <p className="text-xs text-zinc-400">Daily avg</p>
                  <p className="text-base font-semibold text-zinc-700">{average}h</p>
                </div>
              </div>
            </div>

            <div className="h-[240px] w-full sm:h-[320px] lg:h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#615fff" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#615fff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#71717a", fontSize: 13 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 24]}
                    ticks={[0, 6, 12, 18, 24]}
                    tick={{ fill: "#71717a", fontSize: 13 }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#615fff", strokeDasharray: 4 }} />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    stroke="#615fff"
                    strokeWidth={2.5}
                    fill="url(#studyGradient)"
                    dot={{ r: 3, fill: "#fff", stroke: "#615fff", strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: "#615fff", stroke: "#fff", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="w-full xl:col-span-1">
          <StudyHoursChart />
        </div>
      </section>
    </div>
  );
}