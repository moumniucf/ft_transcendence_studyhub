import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) { }

  create(data: { username: string, email: string, password: string }) {
    return this.prisma.user.create({ data })
  }

  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } })
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findByUsernameOrEmail(username: string, email: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [
          { username },
          { email }
        ]
      }
    });
  }

}