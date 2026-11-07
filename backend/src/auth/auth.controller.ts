import { Body, Controller, Get, Post, Query, Redirect, Req, Res, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { Public } from "./decorator/public.decorator.js";
import { RegisterDto, LoginDto } from "./dtos/auth.dto.js";
import { ConfigService } from "@nestjs/config";
import type { Request, Response } from "express";
import { ApiResponse } from "@nestjs/swagger";
import { AuthResDto } from "./dtos/response.dto.js";

@Public()
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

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

    res.cookie("state", state, {
      httpOnly: true,
      //secure: this.configService.get("NODE_ENV") === "production",
      //sameSite: "lax",
      maxAge: 5 * 60 * 1000,
      path: "/",
    });

    return { url };
  }

  @Get("google/callback")
  @Redirect()
  async googleCallBack(
    @Query("code") code: string,
    @Query("state") state: string,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    //if (req.cookies?.state !== state) throw new UnauthorizedException("Invalid OAuth state");

    res.clearCookie("state", {
      httpOnly: true,
      //secure: this.configService.get("NODE_ENV") === "production",
      //sameSite: "lax",
      path: "/",
    });

    const { token } = await this.authService.googleLogin(code);

    res.cookie("token", token, {
      httpOnly: true,
      //secure: this.configService.get("NODE_ENV") === "production",
      //sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    const url = this.configService.getOrThrow("REDIRECT_URL");

    return { url };
  }
}
