import { Module } from "@nestjs/common";
import { UsersModule } from "./users/users.module.js";
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from "@nestjs/config";
import { FriendReqtModule } from "./friendReq/friendReq.module.js";
import { FindPeopleModule } from "./findPeople/findPeople.module.js";
import { FriendsModule } from "./friends/friends.module.js";

@Module({
  imports: [
    UsersModule,
    AuthModule,
    FriendReqtModule,
    FindPeopleModule,
    FriendsModule,
    ConfigModule.forRoot({ isGlobal: true })
  ],
})
export class AppModule {}