import { Controller, Get, Post } from "@nestjs/common";
import { DashboardService } from "./dashboard.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ApiResponse } from "@nestjs/swagger";
import { DashboardDto } from "./dtos/dashboard.dto.js";

@Controller("dashboard")
export class DashboardController {
	constructor(private dashboard: DashboardService) { }

	@Post("/test") //! will remove enpoint later
	test(@User("id") id: string) {
		return this.dashboard.calculeHours(
			[{
				joinedAt: new Date("2026-12-01T06:00:00.000Z"),
				leftedAt: new Date("2026-12-01T11:00:00.000Z"),
			}],
			id,
		);
	}

	@Get()
	@ApiResponse({ type: DashboardDto })
	getDashboard(@User("id") id: string) {
		return this.dashboard.getDashboard(id);
	}
}