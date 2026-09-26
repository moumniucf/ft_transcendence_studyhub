import { Controller, Get } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { currentUser } from "../auth/decorator/current-user.decorator.js";
import type { PayloadType } from "../utils/types.js";
import { PrismaService } from "../prisma/prisma.service.js";

@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    // private readonly prisma: PrismaService
  ) {}

//   @Get("current")
//   getCurrent(@currentUser() payload: PayloadType) {
//     return this.prisma.user.findUnique({ where: { id: payload.id } });
//   }
}