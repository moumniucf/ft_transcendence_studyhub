import Header from "@/components/header";
import { Card, CardHeader, CardContent} from '@/components/ui/card'
import { Badge } from "@/components/ui/badge";

const data = [{fileupload : 14, memebers: 20, hours: 30, rooms:12}];


export default function Dashboard() {
  return (
    <>
      <Header label="Dashboard"></Header>
      <main>
        {/* Dashboard */}
        <div>
          <Card className="border-[#E5E7EB]  w-66.75 h-[128] flex justify-self-center">
            <CardHeader className="flex justify-center">
              <Badge />
            </CardHeader>
            <CardContent >
              <p className="font-bold text-3xl">{data.at(0).memebers}</p>
              <p className="text-gray-400">room joined</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
