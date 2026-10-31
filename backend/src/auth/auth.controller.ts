import { Body, Controller, Get, Post, Query, Redirect, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Public } from './decorator/public.decorator.js';
import { RegisterDto, LoginDto} from './dtos/auth.dto.js';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';
import { ApiResponse } from '@nestjs/swagger';
import { AuthResDto } from './dtos/response.dto.js';

@Public()
@Controller("auth")
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post("register")
  @ApiResponse({type: AuthResDto})
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post("login")
  @ApiResponse({type: AuthResDto})
  login(@Body() body: LoginDto) {
    return this.authService.login(body); 
  }

  @Get("google")
  @Redirect()
  async google() {
    const url = await this.authService.getGoogleUrl();
    return { url };
  }

  @Get("google/callback")
  @Redirect()
  async googleCallBack(@Query("code") code: string, @Res({ passthrough: true }) res: Response) {
    const { accessToken } = await this.authService.googleLogin(code);

    res.cookie("token", accessToken, {
      httpOnly: true,
      path: "/",
    });

    const url = this.configService.getOrThrow<string>("REDIRECT_URL");

    return { url };
  }
}
