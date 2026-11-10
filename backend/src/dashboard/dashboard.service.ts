import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class DashboardService {
	constructor(private prisma: PrismaService) { }

	async userDashboard(userID: string) {
		let hours = 0;
		const res = await this.prisma.activityLogs.findMany({
			where: { userID },
			select: { createdAt: true }
		});
		if (!res.length) return { hours };

		return res.map((time) => {
			// const date = new Date(time.createdAt).getTime();
			const joinedDate = new Date(time.createdAt);
			const nowDate = new Date(); // Current time

			// Extract ONLY the UTC time components (Hours, Minutes, Seconds)
			const joinedHours = joinedDate.getUTCHours() + (joinedDate.getUTCMinutes() / 60) + (joinedDate.getUTCSeconds() / 3600);
			const nowHours = nowDate.getUTCHours() + (nowDate.getUTCMinutes() / 60) + (nowDate.getUTCSeconds() / 3600);

			// Calculate the difference
			let diffHours = nowHours - joinedHours;

			// Handle the case if the user joined yesterday (e.g., joined at 23:00, now it is 02:00)
			if (diffHours < 0) {
				diffHours += 24;
			}

			return {hours: `Time difference today: ${diffHours.toFixed(2)} hours`, joinedDate}
		})
	}
}

//! Need joinedAt and leftAt columns in the room table
//! When a user joins a room, set joinedAt to the current time
//! When a user leaves a room or disconnects, set leftAt to the current time
//! When a user leaves and rejoins the same room, don't reset joinedAt; leftAt is cleared and set again the next time they leave