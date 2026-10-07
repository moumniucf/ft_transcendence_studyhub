import { Controller, Get, Param, Post } from "@nestjs/common";
import { FindPeopleService } from "./findPeople.service.js";
import { Public } from "../auth/decorator/public.decorator.js";
import { User } from "../auth/decorator/user.decorator.js";

@Controller()
export class FindPeopleController {
	constructor(private findPeople: FindPeopleService) { }


	@Get("peoples")
	@Public()
	getUsers() {
		return this.findPeople.getUsers();
	}

	@Post("send-req/:id")
	sendRequest(@Param('id') receiverId: string, @User("id") currentId: string) {
		return this.findPeople.sendRequest(receiverId, currentId);
	}
}