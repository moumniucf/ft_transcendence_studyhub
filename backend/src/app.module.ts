import { Module } from "@nestjs/common";
import { UsersModule } from "./users/users.module.js";
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from "./prisma/prisma.module.js";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true })
  ],
})
export class AppModule {}