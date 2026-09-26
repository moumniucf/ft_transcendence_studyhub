import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthDto } from './dtos/auth.dto.js';
import { Public } from './decorator/public.decorator.js';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @Public()
  register(@Body() body: AuthDto) {
    return this.authService.register(body);
  }

  @Post("login")
  @Public()
  login(@Body() body: AuthDto) {
    return this.authService.login(body);
  }
}
