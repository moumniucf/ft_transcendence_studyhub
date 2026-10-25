import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Public } from './decorator/public.decorator.js';
import { ApiResponse } from '@nestjs/swagger';
import { RegisterDto, LoginDto} from './dtos/auth.dto.js';
import { AuthResDto } from './dtos/response.dto.js';

@Public()
@Controller('auth')
@ApiResponse({type: AuthResDto})
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post("login")
  login(@Body() body: LoginDto) {
    return this.authService.login(body); 
  }
}