import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "../users/users.service.js";
import bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";
import { ErrorCode, JwtPayload } from "../common/types.js";
import { LoginDto, RegisterDto } from "./dtos/auth.dto.js";
import { AuthResDto } from "./dtos/response.dto.js";
import { OAuth2Client } from "google-auth-library";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService {
  private readonly google: OAuth2Client;

  constructor(
    private readonly configService: ConfigService,
    private readonly users: UsersService,
    private readonly jwt: JwtService,
  ) {
    this.google = new OAuth2Client(
      this.configService.get<string>("GOOGLE_CLIENT_ID"),
      this.configService.get<string>("GOOGLE_CLIENT_SECRET"),
      this.configService.get<string>("GOOGLE_CALLBACK_URL"),
    );
  }

  async register(registerDto: RegisterDto): Promise<AuthResDto> {
    const dbUser = await this.users.findByUsernameOrEmail(registerDto.username, registerDto.email);
    if (dbUser) {
      if (dbUser.googleId)
        throw new UnauthorizedException({ code: ErrorCode.OAUTH_LOGIN, message: "use google account to login" });

      if (registerDto.username === dbUser.username)
        throw new ConflictException({ code: ErrorCode.USERNAME_EXISTS, message: "Username already exists" });
      else throw new ConflictException({ code: ErrorCode.EMAIL_EXISTS, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 12);

    const newUser = await this.users.create({
      fullname: registerDto.fullname,
      username: registerDto.username,
      email: registerDto.email,
      password: hashedPassword,
    });

    const payload: JwtPayload = { id: newUser.id };
    const token = await this.jwt.signAsync(payload);

    return { token };
  }

  async login(loginDto: LoginDto): Promise<AuthResDto> {
    const user = await this.users.findByEmailWithPassword(loginDto.email);

    let valid;
    if (user) {
      if (!user.password)
        throw new UnauthorizedException({ code: ErrorCode.OAUTH_LOGIN, message: "use google account to login" });

      valid = user && (await bcrypt.compare(loginDto.password, user.password));
    }

    if (!user || !valid)
      throw new UnauthorizedException({ code: ErrorCode.INVALID_CREDENTIALS, message: "Invalid email or password" });

    if (user.isBlocked)
      throw new ForbiddenException({ code: ErrorCode.LOGIN_BLOCKED, message: "Your account has been blocked" });

    const payload: JwtPayload = { id: user.id };
    const token = await this.jwt.signAsync(payload);

    return { token };
  }

  async getGoogleUrl() {
    return this.google.generateAuthUrl({
      scope: ["openid", "email", "profile"],
    });
  }

  async googleLogin(code: string) {
    const { tokens } = await this.google.getToken(code);

    if (!tokens.id_token) throw new UnauthorizedException("Google did not return an ID token");

    const ticket = await this.google.verifyIdToken({
      idToken: tokens.id_token,
      audience: this.configService.get<string>("GOOGLE_CLIENT_ID"),
    });

    const profile = ticket.getPayload();

    if (!profile?.sub || !profile.email || !profile.email_verified)
      throw new UnauthorizedException("Google account is not verified");

    let user = await this.users.findByGoogleId(profile.sub);

    if (!user) {
      const dbUser = await this.users.findByEmail(profile.email);
      if (dbUser) {
        user = await this.users.updateGoogleId(dbUser.id, profile.sub);
      } else {
        const baseUsername = (profile.given_name ?? "user").toLowerCase().replace(/[^a-z0-9]/g, "");
        const username = `${baseUsername}_${crypto.randomUUID().slice(0, 8)}`;

        user = await this.users.create({
          fullname: profile.name?.trim() || username,
          username,
          email: profile.email,
          googleId: profile.sub,
        });
      }
    } else {
      if (user.isBlocked)
        throw new ForbiddenException({ code: ErrorCode.LOGIN_BLOCKED, message: "Your account has been blocked" });
    }

    const payload: JwtPayload = { id: user.id };
    const accessToken = await this.jwt.signAsync(payload);

    return { accessToken };
  }
}
