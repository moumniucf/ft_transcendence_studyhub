import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Reflector } from "@nestjs/core";
import { IS_PUBLIC } from "../decorator/public.decorator.js";
import { IS_ADMIN } from "../decorator/admin.decorator.js";
import { UsersService } from "../../users/users.service.js";
import { Role } from "../../generated/prisma/enums.js";
import { ErrorCode, JwtPayload } from "../../common/types.js";
import { IS_OWNER } from "../decorator/owner.decorator.js";
import { Socket } from "socket.io";
import { WsException } from "@nestjs/websockets";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
    private readonly reflactor: Reflector
  ) { }


  async websocket(context: ExecutionContext): Promise<boolean> {
      const client = context.switchToWs().getClient<Socket>();
      const userId = client.data.userId;

      if (!userId)
          throw new WsException("Unauthorized");

      const user = await this.userService.findByIdToAuth(userId);

      if (!user)
          throw new WsException("Account no longer exists");

      if (user.isBlocked)
          throw new WsException("Your account is blocked");

      const isOwner = this.reflactor.getAllAndOverride(
          IS_OWNER, [context.getHandler(), context.getClass()]
      );

      if (isOwner && user.role !== Role.OWNER)
          throw new WsException("Access denied");

      const isAdmin = this.reflactor.getAllAndOverride(
          IS_ADMIN, [context.getHandler(), context.getClass()]
      );

      if (isAdmin && user.role !== Role.ADMIN && user.role !== Role.OWNER)
          throw new WsException("Access denied");

      client.data.role = user.role;

      return true;
  }

  async canActivate(context: ExecutionContext) {
    const isPublic = this.reflactor.getAllAndOverride(
      IS_PUBLIC, [context.getHandler(), context.getClass()]
    )

    if (isPublic)
      return true;

    if (context.getType() === "ws")
      return this.websocket(context);

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    if (!authHeader)
      throw new UnauthorizedException({
        code: ErrorCode.INVALID_TOKEN,
        message: "access denied, Missing token"
      });

    const [type, token] = authHeader.split(" ");
    if (!token || type !== "Bearer")
      throw new UnauthorizedException({
        code: ErrorCode.INVALID_TOKEN,
        message: "access denied, Missing token"
      });

    let payload: JwtPayload;

    try {
      payload = await this.jwtService.verifyAsync(
        token,
        { secret: this.configService.getOrThrow<string>("JWT_SECRET") }
      )
    } catch (error) {
      throw new UnauthorizedException({
        code: ErrorCode.INVALID_TOKEN,
        message: "access denied, invalid token"
      });
    }

    const user = await this.userService.findByIdToAuth(payload.id);

    if (!user) throw new UnauthorizedException({
      code: ErrorCode.INVALID_TOKEN,
      message: "account no longer exists"
    })

    if (user.isBlocked) throw new ForbiddenException({
      code: ErrorCode.ACCOUNT_BLOCKED,
      message: "your account is blocked"
    })

    const isOwner = this.reflactor.getAllAndOverride(
      IS_OWNER, [context.getHandler(), context.getClass()]
    )

    if (isOwner && user.role !== Role.OWNER)
      throw new ForbiddenException("access denied");

    const isAdmin = this.reflactor.getAllAndOverride(
      IS_ADMIN, [context.getHandler(), context.getClass()]
    )

    if (isAdmin && user.role !== Role.ADMIN && user.role !== Role.OWNER)
      throw new ForbiddenException("access denied");

    request.user = { ...payload, role: user.role };

    return true;
  }
}