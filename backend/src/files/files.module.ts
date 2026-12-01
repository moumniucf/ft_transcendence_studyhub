import { Module } from "@nestjs/common";
import { FilesController } from "./files.controller.js";
import { FilesService } from "./files.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";
import { ActivityLogsModule } from "../activityLogs/activityLogs.module.js";

@Module({
    imports: [PrismaModule, ActivityLogsModule],
    controllers : [FilesController],
    providers: [FilesService],
    exports: [FilesService],
})

export class FilesModule {}
