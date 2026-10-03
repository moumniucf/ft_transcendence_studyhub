import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';
import { JwtPayload } from './decorator/user.decorator.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService
  ) { }

  async register(registerDto: RegisterDto) {
  
    const dbUser = await this.users.findByUsernameOrEmail(registerDto.username,registerDto.email)
    if (dbUser) {
      if (registerDto.username === dbUser.username)
        throw new ConflictException("Username already exists")
      else
        throw new ConflictException("Email already exists")
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 12);

    const newUser = await this.users.create({
      username: registerDto.username,
      email: registerDto.email,
      password: hashedPassword
    });

    const payload: JwtPayload = { id: newUser.id };
    const accessToken = await this.jwt.signAsync(payload);

    return { accessToken };
  }

  async login(loginDto: LoginDto) {

    const user = await this.users.findByEmailWithPassword(loginDto.email);

    const valid = user && await bcrypt.compare(loginDto.password, user.password);
    if (!user || !valid) throw new UnauthorizedException("Invalid email or password");

    if (user.isBlocked) throw new ForbiddenException("Your account is blocked");

    const payload: JwtPayload = { id: user.id };
    const accessToken = await this.jwt.signAsync(payload);

    return { accessToken };
  }

}
