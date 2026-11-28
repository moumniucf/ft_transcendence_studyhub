import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { Actions } from "../generated/prisma/enums.js";

@Injectable()
export class ActivityLogsService {
	constructor(private prisma: PrismaService) { }

	async getActivityLogs(userID: string) {
		const data = await this.prisma.activityLogs.findMany({ where: { userID }, orderBy:{createdAt: "desc"}, take: 5 });
		return { data };
	}

	async createActivityLog(action: Actions, message: string, userID: string) {
		await this.prisma.activityLogs.create({ data: { action, message, userID, } });
	}
}