import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { PayloadType } from "../../utils/types.js";
import { Reflector } from "@nestjs/core";
import { IS_PUBLIC } from "../decorator/public.decorator.js";
import { ROLES_KEY } from "../decorator/roles.decorator.js";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly reflactor: Reflector
  ) { }

  async canActivate(context: ExecutionContext) {
    const isPublic = this.reflactor.getAllAndOverride(
      IS_PUBLIC,
      [
        context.getHandler(),
        context.getClass()
      ]
    )

    if (isPublic)
      return true;

    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    if (!authHeader)
      throw new UnauthorizedException("access denied, Missing token");

    const [type, token] = authHeader.split(" ");
    if (!token || type !== "Bearer")
      throw new UnauthorizedException("access denied, invalid token");

    let payload: PayloadType;

    try {
      payload = await this.jwtService.verifyAsync(
        token,
        { secret: this.configService.getOrThrow<string>("JWT_SECRET") }
      )
    } catch (error) {
      throw new UnauthorizedException("access denied, invalid token");
    }

    const roles = this.reflactor.getAllAndOverride(
      ROLES_KEY,
      [
        context.getHandler(),
        context.getClass()
      ]
    )

    if (roles && roles.length > 0 && !roles.includes(payload.role))
      throw new ForbiddenException("access denied");

    request.user = payload;

    return true;
  }
}