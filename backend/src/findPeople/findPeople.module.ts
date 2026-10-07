import { Module } from "@nestjs/common";
import { FindPeopleController } from "./findPeople.controller.js";
import { FindPeopleService } from "./findPeople.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";

@Module({
	controllers: [FindPeopleController],
	providers: [FindPeopleService],
	imports: [PrismaModule]
})
export class FindPeopleModule {

}