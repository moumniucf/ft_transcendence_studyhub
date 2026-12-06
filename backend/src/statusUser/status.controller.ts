import { Controller, Get, Param } from "@nestjs/common";
import { User } from "../auth/decorator/user.decorator.js";
import { StatusService } from "./status.service.js";


@Controller()
export class StatusController{


    constructor(private statusService: StatusService) { }

    @Get('/status/:UserId')
    getStatus(
        @Param('userId') id: string
    ) {
        return this.statusService.getStatus(id);
    }

}