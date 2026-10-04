import { Controller, Get } from "@nestjs/common";
import { ActivityLogsService } from "./activityLogs.service.js";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";

@Controller()
export class ActivityLogsController {
	constructor(private activityLogs: ActivityLogsService) {}

	@Get('activity-logs')
	getActivityLogs(@currentUser() current: PayloadType) {
		return this.activityLogs.getActivityLogs(current.id)
	}
}