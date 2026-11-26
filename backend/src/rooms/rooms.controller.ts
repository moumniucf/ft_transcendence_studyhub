import {Controller, Post, Get, Body, Delete, Param} from "@nestjs/common";
import {CreatRoomDto} from "./dto/rooms.dto.js"
import { CreatRoomService } from "./rooms.service.js";
import { User } from "../auth/decorator/user.decorator.js";


@Controller("rooms")
export class RoomsController{
    constructor(private readonly roomsService: CreatRoomService){}
    @Post()
    creatRoom(@User("id") id: string, @Body() dto: CreatRoomDto){
        return this.roomsService.creatroom(id, dto);
    }
    @Get()
    getAllRooms(){
        return this.roomsService.getAllRooms();
    }
    @Delete(":id")
    deleteroom(@Param("id") id:string){
        return this.roomsService.deleteroom(id);
    }
}
