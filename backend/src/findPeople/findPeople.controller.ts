import { Controller, Get, Param, Post } from "@nestjs/common";
import { FindPeopleService } from "./findPeople.service.js";
import { Public } from "../auth/decorator/public.decorator.js";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";

@Controller()
export class FindPeopleController {
	constructor(private findPeople: FindPeopleService) { }


	@Get("peoples")
	@Public()
	getUsers() {
		return this.findPeople.getUsers();
	}

	@Post("send-req/:id")
	sendRequest(@Param('id') receiverId: string, @currentUser() current: PayloadType) {
		return this.findPeople.sendRequest(receiverId, current.id);
	}
}