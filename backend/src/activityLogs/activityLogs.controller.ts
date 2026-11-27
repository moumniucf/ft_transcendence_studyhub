import { Controller, Get } from "@nestjs/common";
import { ActivityLogsService } from "./activityLogs.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ActivityLogsDto } from "./dtos/activity-logs.dto.js";
import { ApiResponse } from "@nestjs/swagger";

@Controller()
export class ActivityLogsController {
	constructor(private activityLogs: ActivityLogsService) {}

	@Get('activity-logs')
	@ApiResponse({ type: ActivityLogsDto })
	getActivityLogs(@User("id") id: string) {
		return this.activityLogs.getActivityLogs(id)
	}
}