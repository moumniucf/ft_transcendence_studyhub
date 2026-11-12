import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class DashboardService {
	constructor(private prisma: PrismaService) { }

	//private calcHours(joinedAt: Date, leftAt: Date, isLeft: boolean) {
	//	const joined = new Date(joinedAt);
	//	const end = isLeft ? new Date(leftAt) : new Date();
	//	const totalSeconds = Math.max(0, Math.floor((end.getTime() - joined.getTime()) / 1000));
	//	const hours = Math.floor(totalSeconds / 3600);
	//	const minutes = Math.floor((totalSeconds % 3600) / 60);

	//	return { timer: `${hours}h:${minutes}m` };
	//}
	private async calcHours(data: { createdAt: Date }[], isLeft: boolean, userID: string) {
		const arrTotalSeconds = data.map(props => {
			const joined = new Date(props.createdAt);
			const end = isLeft ? new Date(props.createdAt) : new Date();
			const totalSeconds = Math.max(0, Math.floor((end.getTime() - joined.getTime()) / 1000));

			return totalSeconds;
		});
		let sum = 0;
		arrTotalSeconds.forEach(element => { sum += element });
		const hours = Math.floor(sum / 3600);
		const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
		const today = week[(new Date()).getUTCDay()];
		//console.log(today);
		const res = await this.prisma.dashboard.upsert({
			where: { userID },
			create: { userID, [today]: hours },
			update: { [today]: hours },
			omit: { userID: true, id: true }
		})
		//console.log("res: ", res);
		let value = 0;
		return {
			week: week.map((day) => ({ day, hours: res[day] })),
			hours: [{ name: "Studing", value: res[today] }, { name: "Remaining", value: 24 - res[today] }]
		};
	}

	private numFileShared() {

	}

	private numRoomCreated() {

	}

	async userDashboard(userID: string) {
		let hours = 0;
		//! Need joinedAt, leftAt, isLeft in the room table
		const res = await this.prisma.activityLogs.findMany({
			where: { userID },
			select: { createdAt: true }
		});
		if (!res.length) return { hours: 0 };
		//hours = 
		return await this.calcHours(res, false, userID);
	}
}
