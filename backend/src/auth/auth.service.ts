import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthDto } from './dtos/auth.dto.js';
import { UsersService } from '../users/users.service.js';
import bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';
import { PayloadType } from '../utils/types.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService
  ) {}

  async register(authDto: AuthDto) {
    const { email, password } = authDto;

    const dbUser = await this.users.findByEmail(email);
    if (dbUser)
      throw new ConflictException("try other email");

    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await this.users.create({ email, password: hashedPassword });

    const payload: PayloadType = {id: newUser.id};
    const accessToken = await this.jwt.signAsync(payload);

    return accessToken;
  }

  async login(authDto: AuthDto) {
    const { email, password } = authDto;

    const dbUser = await this.users.findByEmail(email);
    if (!dbUser)
      throw new UnauthorizedException("try other email");

    const valid = await bcrypt.compare(password, dbUser.password);
    if (!valid)
      throw new UnauthorizedException("try other email");

    const payload: PayloadType = {id: dbUser.id};
    const accessToken = await this.jwt.signAsync(payload);

    return accessToken;
  }

}
