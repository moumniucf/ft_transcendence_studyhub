import { Module } from "@nestjs/common";
import { UsersModule } from "./users/users.module.js";
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from "@nestjs/config";
import { FriendReqtModule } from "./friendReq/friendReq.module.js";
import { FindPeopleModule } from "./findPeople/findPeople.module.js";
import { FriendsModule } from "./friends/friends.module.js";
import { ActivityLogsModule } from "./activityLogs/activityLogs.module.js";
import { PrismaModule } from "./prisma/prisma.module.js";
import { NoteModule } from "./Notes/Note.Module.js";
import { CategoriesModule } from "./categories/categories.module.js";
import { FilesModule } from "./files/files.module.js";

@Module({
  imports: [
    UsersModule,
    AuthModule,
    FriendReqtModule,
    FindPeopleModule,
    FriendsModule,
    ActivityLogsModule,
    PrismaModule,
    NoteModule,
    CategoriesModule,
    FilesModule,
    ConfigModule.forRoot({ isGlobal: true,
        envFilePath: '.env',
     })
  ],
})
export class AppModule {}