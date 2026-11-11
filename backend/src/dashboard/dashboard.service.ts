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
	private calcHours(data: { createdAt: Date }[], isLeft: boolean) {
		const arrTotalSeconds = data.map(props => {
			const joined = new Date(props.createdAt);
			const end = isLeft ? new Date(props.createdAt) : new Date();
			const totalSeconds = Math.max(0, Math.floor((end.getTime() - joined.getTime()) / 1000));

			return totalSeconds;
		});
		let sum = 0;
		arrTotalSeconds.forEach(element => { sum += element });
		return Math.floor(sum / 3600);
	}

	private numFileShared() {

	}

	private numRoomCreated() {
		
	}

	async userDashboard(userID: string) {
		let hours = 0;
		const dashboard = {
			hours: 0,
			fileShared: 0,
			roomCreated: 0
		}
		//! Need joinedAt, leftAt, isLeft in the room table
		const res = await this.prisma.activityLogs.findMany({
			where: { userID },
			select: { createdAt: true }
		});
		if (!res.length) return { hours };
		dashboard.hours = this.calcHours(res, false)
		return dashboard;
	}
}
