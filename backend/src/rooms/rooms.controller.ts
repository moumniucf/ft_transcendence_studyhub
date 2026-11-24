import {Controller, Post, Get, Body} from "@nestjs/common";
import {CreatRoomDto} from "./dto/rooms.dto.js"

@Controller("rooms")
export class RoomsController{
    @Post()
    creatRoom(@Body() dto: CreatRoomDto){
        return {message: "Room Created", data: dto};
    }
}