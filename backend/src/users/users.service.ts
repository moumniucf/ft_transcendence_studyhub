import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { Role } from "../generated/prisma/enums.js";
import bcrypt from "bcrypt";
import { ErrorCode } from "../common/types.js";
import { UpdatePasswordDto, UpdateUserDto } from "./dtos/user.dto.js";
import { UserResDto } from "./dtos/response.dto.js";
import { MessageResDto } from "../common/response.dto.js";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) { }

  async create(data: { fullname: string; username: string; email: string; password?: string, googleId?: string }) {
    return await this.prisma.user.create({ data });
  }

  async findById(id: string): Promise<UserResDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      omit: { password: true },
    });

    if (!user) throw new NotFoundException("User not exists");

    return user;
  }

  async findByGoogleId(googleId: string) {
    return await this.prisma.user.findUnique({
      where: { googleId },
      omit: { password: true },
    });
  }

  async findByIdToAuth(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
      select: { role: true, isBlocked: true },
    });
  }

  async findByUsernameOrEmail(username: string, email: string) {
    return await this.prisma.user.findFirst({
      where: { OR: [{ username }, { email }] },
    });
  }

  async findByEmail(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByEmailWithPassword(email: string) {
    return await this.prisma.user.findUnique({
      where: { email },
      omit: { password: false },
    });
  }

  async updateGoogleId(id: string, googleId: string) {
    return await this.prisma.user.update({
      where: { id },
      data: { googleId }
    });
  }

  async updateData(id: string, data: UpdateUserDto): Promise<MessageResDto> {
    const user = await this.findById(id);
    if (Object.keys(data).length === 0) return { message: "No changes provided" };

    if (data.username && data.username !== user.username) {
      const dbUser = await this.prisma.user.findUnique({
        where: { username: data.username },
      });

      if (dbUser) throw new ConflictException({ code: ErrorCode.USERNAME_EXISTS, message: "Username already exists" });
    }

    if (data.email && data.email !== user.email) {
      const dbUser = await this.prisma.user.findUnique({
        where: { email: data.email },
      });

      if (dbUser) throw new ConflictException({ code: ErrorCode.EMAIL_EXISTS, message: "Email already exists" });
    }

    await this.prisma.user.update({ data, where: { id } });
    return { message: "Profile updated successfully" };
  }

  async updatePassword(id: string, data: UpdatePasswordDto): Promise<MessageResDto> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      omit: { password: false },
    });

    if (!user) throw new NotFoundException("User not exists");

    if (!user.password) return { message: "Google Users Can't set Password" };

    const valid = await bcrypt.compare(data.newPasword, user.password);
    if (!valid) throw new UnauthorizedException("Wrong current password");

    const hashedPassword = await bcrypt.hash(data.newPasword, 12);

    await this.prisma.user.update({
      data: { password: hashedPassword },
      where: { id },
    });

    return { message: "Password Updated" };
  }

  async updateRole(id: string, role: Role): Promise<MessageResDto> {
    const user = await this.findById(id);

    if (user.role === role) return { message: "Role is already set" };

    await this.prisma.user.update({
      data: { role },
      where: { id },
    });

    return { message: "Role Updated" };
  }

  async updateState(id: string, isBlocked: boolean): Promise<MessageResDto> {
    const user = await this.findById(id);

    if (user.isBlocked === isBlocked) {
      return {
        message: isBlocked ? "User already blocked" : "User already not blocked",
      };
    }

    await this.prisma.user.update({
      data: { isBlocked },
      where: { id },
    });

    return {
      message: isBlocked ? "User blocked" : "User unblocked",
    };
  }

  async remove(id: string): Promise<MessageResDto> {
    const user = await this.findById(id);
    await this.prisma.user.delete({ where: { id } });
    return { message: "User deleted" };
  }

  async getUsersByQuery(q: string, page: number, id: string) {
    const n = 12;
    const data = await this.prisma.user.findMany({
      where: { NOT: { id }, username: { contains: q, mode: "insensitive" } },
      select: { id: true, username: true, fullname: true, avatar: true },
      skip: n * (page - 1),
      take: n,
    });

    return {data};
  }

  async numberOfUsersByQuery(q: string, id: string) {
    const total = await this.prisma.user.count({ where: { NOT: { id }, username: { contains: q, mode: "insensitive" } }, });
    return { total };
  }
}
