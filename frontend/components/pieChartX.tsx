"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip} from "recharts";
import { Card, CardContent} from "./ui/card";

const studyday = 19;

const studyHours = [
  {
    name: "Studing",
    value: studyday,
  },
  {
    name:"Remaining",
    value: 24 - studyday,
  }
];

const COLORS = ["#615fff", "gray"];

export default function StudyHoursChart() {
  return (
    <div className="fixed bottom-0 right-10 py-22">
      <Card className="sm:w-[700] sm:h-175 rounded-4xl">
        <CardContent className="w-full h-full relative">

          <span>hello</span>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={studyHours} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={80} outerRadius={120}>
                {studyHours.map((item,index) => (<Cell key={item.name} fill={COLORS[index]} />))}
              </Pie>
              <Tooltip formatter={(value) => (value + " h")} wrapperStyle={{ zIndex: 50 }}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-2xl font-bold text-black"> {studyday} / 24 h</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}