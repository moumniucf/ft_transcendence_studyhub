import {Controller, Post, Get, Body} from "@nestjs/common";

@Controller("rooms")
export class RoomsController{
    @Post()
    creatRoom(){
        return ("Room Created");
    }
}