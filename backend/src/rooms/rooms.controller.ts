import { Controller, Post, Get, Body, Delete, Param, DefaultValuePipe, ParseIntPipe, Query } from "@nestjs/common";
import { CreatRoomDto, SearchRoomDto } from "./dto/rooms.dto.js"
import { CreatRoomService } from "./rooms.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { ApiResponse } from "@nestjs/swagger";


@Controller("rooms")
export class RoomsController {
    constructor(private readonly roomsService: CreatRoomService) { }
    @Post()
    creatRoom(@User("id") id: string, @Body() dto: CreatRoomDto) {
        return this.roomsService.creatroom(id, dto);
    }
    @Get()
    getAllRooms(@User("id") userId: string) {
        return this.roomsService.getAllRooms(userId);
    }
    @Get("search")
    @ApiResponse({ type: SearchRoomDto })
    getAllRoomsByQuery(
        @User("id") userId: string,
        @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query("q") q?: string
    ) {
        return this.roomsService.getAllRoomsByQuery(userId, q, page);
    }
    @Delete(":id")
    deleteroom(@Param("id") id: string, @User("id") userId: string) {
        return this.roomsService.deleteroom(id, userId);
    }
    @Get(":id")
    getRoomInfo(@Param("id") roomId: string, @User("id") userId: string) {
        return this.roomsService.getRoomInfo(roomId, userId);
    }
    @Post(":id/join")
    joinRoom(@Param("id") roomId: string, @User("id") userId: string) {
        return this.roomsService.joinRoom(roomId, userId);
    }
    @Post(":id/leave")
    leaveRoom(@Param("id") roomId: string, @User("id") userId: string) {
        return this.roomsService.leaveRoom(roomId, userId);
    }
    @Get(":id/members")
    getAllMembers(@Param("id") roomId: string, @User("id") userId: string) {
        return this.roomsService.getRoomMembers(roomId, userId);
    }
}
