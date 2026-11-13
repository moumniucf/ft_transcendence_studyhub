"use client";import {ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, PieChart, Pie} from 'recharts'
import { Card, CardContent} from '../../../components/ui/card'
import Profile from '../../../app/(main)/profile/page'
import StudyHoursChart from '../../../components/pieChartX'


const chartData = [
  { day: "Mon", hours: 24 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 6 },
  { day: "Thu", hours: 12 },
  { day: "Fri", hours: 7 },
  { day: "Sat", hours: 23 },
  { day: "Sun", hours: 1 }
];

export default function Dashboard() {
  return (
    <>
      {/* <div className="h-fit">
        <Profile/>
      </div> */}
      <div className=" flex items-end justify-start p-40">
        <Card className="min-w-10/12 h-[600px] rounded-4x">
        <div>
          <span className="text-3xl text-black left-7 mx-7">Study Activity</span> <br />
          <span className="text-2xl mx-7 text-zinc-500">Hours studied per day this week</span>
        </div>
          <CardContent className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }} className="">
                <defs>
                  <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#615fff" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#615fff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine tickLine={false}  tick={{fill:"#615fff" ,fontSize:"15px"}}/>
                <YAxis axisLine tickLine={false} domain={[0,24]} tick={{fill:"#615fff", fontSize:"15px"}}/>
                <Tooltip contentStyle={{width:"85px", height:"60px", color:"#b06cf7"}}/>
                <Area type="monotone" dataKey="hours" fill="url(#studyGradient)" stroke="#4300e6" strokeWidth="2px" dot={{color:"red", fill:"#615fff", strokeWidth:"4px"}} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <div className=" min-h-screen flex items-end justify-end p-30">
        <StudyHoursChart/>
      </div>
    </>
  );
}