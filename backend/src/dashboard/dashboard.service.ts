import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class DashboardService {
	constructor(private prisma: PrismaService) { }

	private getStartOfWeek() {
		const date = new Date("2026-11-23T10:00:00.000Z");
		const day = date.getUTCDay();
		const start = date.getUTCDate() - day + (day === 0 ? -6 : 1);
		return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), start));
	}

	//! will put this func to private later
	async calculeHours(data: { joinedAt: Date, leftedAt: Date }[], userID: string) {
		const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
		const days = { Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0 }

		for (const room of data) {
			const current = new Date(room.joinedAt);
			const endTime = room.leftedAt ? new Date(room.leftedAt) : new Date();

			while (current < endTime) {
				const midNight = new Date(current);
				midNight.setUTCHours(24, 0, 0, 0);
				const segmentEnd = endTime < midNight ? endTime : midNight;
				const sec = Math.max(0, Math.floor((segmentEnd.getTime() - current.getTime()) / 1000));

				days[week[current.getUTCDay()]] += sec;
				current.setTime(segmentEnd.getTime());
			}
		}
		const weekStart = this.getStartOfWeek();
		const res = await this.prisma.dashboard.findUnique({ where: { userID } });
		const newWeek = !res || res.weekStart < weekStart;

		if (newWeek) {
			await this.prisma.dashboard.upsert({
				where: { userID },
				create: { userID, weekStart, ...days },
				update: { weekStart, ...days },
			})
		}
		else {
			await this.prisma.dashboard.update({
				where: { userID },
				data: {
					Sun: { increment: days.Sun },
					Mon: { increment: days.Mon },
					Tue: { increment: days.Tue },
					Wed: { increment: days.Wed },
					Thu: { increment: days.Thu },
					Fri: { increment: days.Fri },
					Sat: { increment: days.Sat },
				},
			})
		}
	}

	async getDashboard(userID: string) {
		const res = await this.prisma.dashboard.findUnique({
			where: { userID },
			omit: { userID: true, id: true },
		})
		const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
		const weekStart = this.getStartOfWeek();
		const isCurrent = res && res.weekStart >= weekStart;
		const data = isCurrent ? res : { Sun: 0, Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0 };
		const today = week[new Date().getUTCDay()];
		const toHours = (sec: number) => Math.round(sec / 3600);

		return {
			week: week.map(day => ({ day, hours: toHours(data[day]) })),
			hours: [
				{ name: "Studing", value: toHours(data[today]) },
				{ name: "Remaining", value: Math.max(0, 24 - toHours(data[today])) },
			],
		}
	}
}
