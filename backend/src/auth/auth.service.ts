import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';
import { PayloadType } from '../utils/types.js';
import { RegisterDto } from './dtos/register.dto.js';
import { LoginDto } from './dtos/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService
  ) { }

  async register(registerDto: RegisterDto) {
    const { username, email, password } = registerDto;

    const dbUser = await this.users.findByUsernameOrEmail(username, email);
    if (dbUser) {
      if (dbUser.email === email)
        throw new ConflictException("Email already exists");
      else
        throw new ConflictException("Username already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await this.users.create({ username, email, password: hashedPassword });

    const payload: PayloadType = { id: newUser.id, role: newUser.role };
    const accessToken = await this.jwt.signAsync(payload);

    return accessToken;
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const dbUser = await this.users.findByEmail(email);
    if (!dbUser)
      throw new UnauthorizedException("Invalid email or password");

    const valid = await bcrypt.compare(password, dbUser.password);
    if (!valid)
      throw new UnauthorizedException("Invalid email or password");

    const payload: PayloadType = { id: dbUser.id, role: dbUser.role };
    const accessToken = await this.jwt.signAsync(payload);

    return accessToken;
  }

}
