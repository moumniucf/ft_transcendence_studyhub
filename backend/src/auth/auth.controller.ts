import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Public } from './decorator/public.decorator.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { Roles } from './decorator/roles.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @Public()
  @Roles(Role.ADMIN)
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post("login")
  @Public()
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }
}
