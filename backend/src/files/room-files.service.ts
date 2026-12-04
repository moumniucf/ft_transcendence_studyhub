
import { BadRequestException, ForbiddenException, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { FilesService } from "./files.service.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";

import {
    MAX_ROOM_FILES,
    MAX_ROOM_STORAGE,
    MAX_ROOM_USER_FILES,
    MAX_ROOM_USER_STORAGE
} from "./files.constants.js";

@Injectable()
export class RoomFilesService {
    private readonly logger = new Logger(FilesService.name)
    constructor(
        private readonly prisma: PrismaService,
        private readonly filesService: FilesService,
    ) {
    }

    private async checkRoomMembership(roomId: string, userId: string) {
        const member = await this.prisma.members.findFirst({
            where: {
                roomId,
                userId,
                isJoined: true,
            },
            select: {
                id: true
            }
        });
        if (!member)
            throw new ForbiddenException("You are not a member of this room")
    }

    async getRoomFiles(roomId: string, userId: string) {
        await this.checkRoomMembership(roomId, userId);
        const roomFiles = await this.prisma.roomFile.findMany({
            where: {
                roomId,
            },
            select: {
                id: true,
                name: true,
                extension: true,
                size: true,
                uploadedAt: true,
                uploaderId: true,
                uploader: {
                    select: { fullname: true }
                },
                room:{
                    select: {
                        ownerId: true,
                    }
                }
            },
            orderBy:{
                uploadedAt: 'desc',
            }
        })
        return roomFiles.map(file => ({
            ...file,
            uploaderName: file.uploader?.fullname ?? "Deleted user",
            canDelete: file.room.ownerId === userId || file.uploaderId === userId
        }));
    }

    async uploadRoomFile(file: Express.Multer.File, roomId: string, userId: string) {
        try {
            await this.checkRoomMembership(roomId, userId);
            const count = await this.prisma.roomFile.count({
                where: { roomId },
            });

            if (count >= MAX_ROOM_FILES)
              throw new BadRequestException(
                `File limit reached. A room can contain up to ${MAX_ROOM_FILES} files.`);
            const result = await this.prisma.roomFile.aggregate({
                where: { roomId },
                _sum: { size: true}
            })
            const usedStorage = result._sum.size ?? 0;
            if (usedStorage + file.size > MAX_ROOM_STORAGE)
                throw new BadRequestException(
                    `Storage limit exceeded. A room can store up to ${MAX_ROOM_STORAGE / (1024 * 1024 * 1024)} GiB of files.`);
            //!Added
            const userCount = await this.prisma.roomFile.count({
                where: { roomId, uploaderId: userId },
            });

            if (userCount >= MAX_ROOM_USER_FILES)
                throw new BadRequestException(
                    `You can upload up to ${MAX_ROOM_USER_FILES} files per room.`);

            const userResult = await this.prisma.roomFile.aggregate({
                where: { roomId, uploaderId: userId },
                _sum: { size: true }
            });

            const userUsedStorage = userResult._sum.size ?? 0;

            if (userUsedStorage + file.size > MAX_ROOM_USER_STORAGE)
                throw new BadRequestException(
                    `You can store up to ${MAX_ROOM_USER_STORAGE / (1024 * 1024)} MiB of files per room.`);
            //!

            const { extension, mimeType } = await this.filesService.validateUploadedFile(file);

            const createdFile = await this.prisma.roomFile.create({
                data: {
                    name: file.originalname,
                    extension,
                    mimeType,
                    size: file.size,
                    uploaderId: userId,
                    storageKey: file.filename,
                    roomId
                },
                omit: { storageKey: true },
            })
            return createdFile;
        } catch (error) {
            await this.filesService.removePhysicalFiles([file.filename]);
            throw error
        }
    }

    private async findRoomFile(id : string, roomId: string){
        const file = await this.prisma.roomFile.findUnique({
            where: { id, roomId },
        })
        if (!file)
            throw new NotFoundException("File not found")
        return file;
    }

    private async streamRoomFile(id : string, roomId: string, userId: string, disposition: 'inline' | 'attachment')
    {
        await this.checkRoomMembership(roomId, userId);
        const file = await this.findRoomFile(id, roomId);
        return this.filesService.streamStoredFile(file, disposition)
    }

    async previewRoomFile(id: string, roomId: string, userId: string) {
        return this.streamRoomFile(id, roomId, userId, 'inline')
    }

    async downloadRoomFile(id: string, roomId: string, userId: string) {
        return this.streamRoomFile(id, roomId, userId, 'attachment')
    }

    async deleteRoomFile(id: string, roomId: string, userId: string) {
        await this.checkRoomMembership(roomId, userId);
        try {

            const deletedFile = await this.prisma.roomFile.delete({
                where: {
                    id, roomId,
                    OR: [
                        { uploaderId: userId },
                        { room: { ownerId: userId } }
                    ]
                }
            })
            await this.filesService.removePhysicalFiles([deletedFile.storageKey])
            return { message: "File deleted successfully" };
        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new NotFoundException("File not found or you are not allowed to delete it")
            }
            throw error
        }
    }
}
