import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Public } from './decorator/public.decorator.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { ApiResponse } from '@nestjs/swagger';
import { AuthResponseDto } from './dtos/auth.dto.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @ApiResponse({type: AuthResponseDto})
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post("login")
  @ApiResponse({type: AuthResponseDto})
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }
}
