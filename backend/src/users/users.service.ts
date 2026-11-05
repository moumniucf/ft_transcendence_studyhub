import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException, UnauthorizedException, UnsupportedMediaTypeException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { Role } from "../generated/prisma/enums.js";
import bcrypt from "bcrypt";
import { ErrorCode } from "../common/types.js";
import { UpdatePasswordDto, UpdateUserDto } from "./dtos/user.dto.js";
import { UserResDto } from "./dtos/response.dto.js";
import { MessageResDto } from "../common/response.dto.js";
import { fileTypeFromBuffer } from "file-type";
import { join, basename } from "node:path";
import { randomUUID } from "node:crypto";
import { unlink, writeFile } from "node:fs/promises";
import { Prisma } from "../generated/prisma/client.js";
@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name)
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
    if (!valid) throw new UnauthorizedException({ code: ErrorCode.UNAUTHORIZED, message: "Wrong current password" });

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
    let avatar;
    try {
      const user = await this.prisma.user.delete(
        {
          where: { id },
          select: { avatar: true }
        }
      );
      avatar = user.avatar
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        throw new NotFoundException({ code: ErrorCode.NOT_FOUND, message: "User not found" })
      }
      throw error
    }

    if (avatar !== "/avatars/default-avatar.png") {
      const avatarPath = join(process.cwd(), 'uploads', 'avatars', basename(avatar))
      try {
        await unlink(avatarPath)
      } catch (error) {
        this.logger.error(`Failed to delete avatar: ${basename(avatar)}`, error)
      }
    }
    return { message: "User deleted" };
  }

  async getUsersByQuery(q: string | undefined, page: number, id: string) {
    if (!q) return [];
    if (page <= 0) throw new BadRequestException({ code: "invalid_queries", message: "Validation failed (must be greater than 0)" }) //!
    if (typeof q !== 'string') throw new BadRequestException({ code: "invalid_queries", message: "Search query must be a string" }) //!

    const n = 12;
    q = q.replaceAll("%", "\\%").replaceAll("_", "\\_")
    const data = await this.prisma.user.findMany({
      where: { NOT: { id }, username: { contains: q, mode: "insensitive" } },
      select: { id: true, username: true, fullname: true, avatar: true },
      skip: n * (page - 1),
      take: n,
    });

    return { data };
  }

  async numberOfUsersByQuery(q: string | undefined, id: string) {
    if (!q) return 0;
    if (typeof q !== 'string') throw new BadRequestException({ code: "invalid_queries", message: "Search query must be a string" }) //!

    const total = await this.prisma.user.count({ where: { NOT: { id }, username: { contains: q, mode: "insensitive" } }, });
    return { total };
  }

  private async replaceAvatar(userId: string, previousAvatar: string, newAvatarUrl: string) {
    try {

      await this.prisma.user.update({
        where: {
          id: userId,
          avatar: previousAvatar
        },
        data: { avatar: newAvatarUrl }
      })

    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        const user = await this.prisma.user.findUnique({
          where: { id: userId }, select: { id: true }
        })
        if (!user)
          throw new NotFoundException("User not found")
        throw new ConflictException("Avatar update conflict")
      }
      throw error
    }
    if (previousAvatar !== "/avatars/default-avatar.png") {
      const avatarPath = join(process.cwd(), 'uploads', 'avatars', basename(previousAvatar))
      try {
        await unlink(avatarPath)
      } catch (cleanupError) {
        this.logger.error(`Failed to delete previous avatar: ${basename(previousAvatar)}`, cleanupError)
      }
    }
  }

  async uploadAvatarBy(avatar: Express.Multer.File, userId: string) {
    const avatarData = await fileTypeFromBuffer(avatar.buffer);
    if (avatarData === undefined)
      throw new UnsupportedMediaTypeException("Unable to identify the uploaded file format")
    if (
      avatarData.mime != 'image/png' &&
      avatarData.mime != 'image/jpeg' &&
      avatarData.mime != 'image/webp'
    )
      throw new UnsupportedMediaTypeException("Unsupported image format")
    const avatarName = `${randomUUID()}.${avatarData.ext}`
    const avatarPath = join(process.cwd(), 'uploads', 'avatars', avatarName)
    const user = await this.findById(userId);

    const previousAvatar = user.avatar;
    await writeFile(avatarPath, avatar.buffer, { flag: 'wx' });

    const avatarUrl = `/avatars/${avatarName}`
    try {
      await this.replaceAvatar(userId, previousAvatar, avatarUrl);

    } catch (error) {
      try {
        await unlink(avatarPath)
      } catch (cleanupError) {
        this.logger.error(`Failed to delete uploaded avatar: ${avatarName}`, cleanupError)
      }
      throw error
    }
    return { avatarUrl }; // add success message
  }

  async resetAvatarBy(userId: string) {
    const defaultAvatarUrl = `/avatars/default-avatar.png`
    const user = await this.findById(userId)
    const avatar = user.avatar
    await this.replaceAvatar(userId, avatar, defaultAvatarUrl);
    return { defaultAvatarUrl }; // add success message
  }
}
