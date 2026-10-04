import { Controller, Get } from "@nestjs/common";
import { ActivityLogsService } from "./activityLogs.service.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller()
export class ActivityLogsController {
	constructor(private activityLogs: ActivityLogsService) {}

	@Get('activity-logs')
	getActivityLogs(@User("id") id: string) {
		return this.activityLogs.getActivityLogs(id)
	}
}