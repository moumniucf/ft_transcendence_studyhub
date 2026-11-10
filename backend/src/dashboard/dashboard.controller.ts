import { Controller, Get } from "@nestjs/common";
import { DashboardService } from "./dashboard.service.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller("dashboard")
export class DashboardController {
	constructor(private dashboard: DashboardService) { }

	@Get()
	userDashboard(@User("id") id: string) {
		return this.dashboard.userDashboard(id);
	}
}