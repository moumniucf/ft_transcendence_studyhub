import { Controller, Post, Get, Body, Delete, Param, Patch, Query} from "@nestjs/common";
import { CreatRoomDto, UpdateRoomDto } from "./dto/rooms.dto.js"
import { CreatRoomService } from "./rooms.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { EditsPaginationDto } from "../notes/dtos/notes.dto.js";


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
    @Get(":id/chats")
    getUserJoinedChatIds(@Param("id") userId:string){
        return this.roomsService.getUserJoinedChatIds(userId);
    }
    @Patch(":id")
    updateRoomData(@Param("id") roomId:string, @User("id") userId:string , @Body() dto: UpdateRoomDto){
        return this.roomsService.updateRoomData(roomId, userId ,dto);
    }
    @Get(":id/members")
    getAllMembers(@Query() query: EditsPaginationDto, @Param("id") roomId: string, @User("id") userId: string) {
        return this.roomsService.getRoomMembers(query, roomId, userId);
    }
}
