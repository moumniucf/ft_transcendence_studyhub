import { Body, Controller, Cookies, Get, Post, Query, Redirect, Req, Res, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { Public } from "./decorator/public.decorator.js";
import { RegisterDto, LoginDto } from "./dtos/auth.dto.js";
import { ConfigService } from "@nestjs/config";
import type { Request, Response } from "express";
import { ApiResponse } from "@nestjs/swagger";
import { AuthResDto } from "./dtos/response.dto.js";
import { HttpAdapterHost } from "@nestjs/core";

@Public()
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
    private readonly adapterHost: HttpAdapterHost
  ) { }

  @Post("register")
  @ApiResponse({ type: AuthResDto })
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post("login")
  @ApiResponse({ type: AuthResDto })
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  @Get("google")
  @Redirect()
  google(@Res({ passthrough: true }) res: Response) {
    const { url, state } = this.authService.getGoogleUrl();

    this.adapterHost.httpAdapter.setCookie(res, "state", state, {
      httpOnly: true,
      secure: this.configService.get("NODE_ENV") === "production",
      sameSite: "lax",
      maxAge: 5 * 60,
      path: "/"
    })

    return { url };
  }

  @Get("google/callback")
  @Redirect()
  async googleCallBack(
    @Query("code") code: string,
    @Query("state") queryState: string,
    @Cookies("state") cookieState: string,
    @Res({ passthrough: true }) res: Response,
  ) {

    if (cookieState !== queryState) throw new UnauthorizedException("Invalid OAuth state");

    this.adapterHost.httpAdapter.clearCookie(res, "state");

    const { token } = await this.authService.googleLogin(code);

    this.adapterHost.httpAdapter.setCookie(res, "token", token, {
      httpOnly: true,
      secure: this.configService.get("NODE_ENV") === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60,
      path: "/"
    })

    const url = this.configService.getOrThrow("REDIRECT_URL");

    return { url };
  }
}
