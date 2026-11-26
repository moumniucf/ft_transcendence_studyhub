import {Controller, Post, Get, Body} from "@nestjs/common";
import {CreatRoomDto} from "./dto/rooms.dto.js"
import { CreatRoomService } from "./rooms.service.js";


@Controller("rooms")
export class RoomsController{
    constructor(private readonly roomsService: CreatRoomService){}
    @Post()
    creatRoom(@Body() dto: CreatRoomDto){
        return this.roomsService.creatroom(dto);
    }
    @Get()
    getAllRooms(){
        return this.roomsService.getAllRooms();
    }
}
