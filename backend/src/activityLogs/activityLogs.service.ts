import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class ActivityLogsService {
	constructor(private prisma: PrismaService) { }

	async getActivityLogs(userID: string) {
		return await this.prisma.activityLogs.findMany({where: {userID}})
	}
}