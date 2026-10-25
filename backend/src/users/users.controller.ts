import { Body, Controller, Delete, ForbiddenException, Get, Param, ParseUUIDPipe, Patch } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { UpdateUserDto } from "./dtos/user.dto.js";
import { UpdateRoleDto } from "./dtos/user.dto.js";
import { Admin } from "../auth/decorator/admin.decorator.js";
import { UpdatePasswordDto } from "./dtos/user.dto.js";
import { UpdateStateDto } from "./dtos/user.dto.js";
import { ApiResponse } from "@nestjs/swagger";
import { UserResDto } from "./dtos/response.dto.js";
import { MessageResDto } from "../common/response.dto.js";

@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) { }

  @Get("me")
  @ApiResponse({type: UserResDto})
  getCurrent(@User("id") id: string) {
    return this.usersService.findById(id);
  }

  @Patch("me")
  @ApiResponse({type: MessageResDto})
  updateCurrentData(@User("id") id: string, @Body() data: UpdateUserDto) {
    return this.usersService.updateData(id, data);
  }

  @Patch("me/password")
  @ApiResponse({type: MessageResDto})
  updateCurrentPass(@User("id") id: string, @Body() data: UpdatePasswordDto) {
    return this.usersService.updatePassword(id, data);
  }

  @Delete("me")
  @ApiResponse({type: MessageResDto})
  deleteCurrent(@User("id") id: string) {
    return this.usersService.remove(id);
  }

  @Patch(":id/role")
  @Admin()
  @ApiResponse({type: MessageResDto})
  updateRole(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string, @Body() data: UpdateRoleDto) {
    if (id === currentId) throw new ForbiddenException("You cannot change your own role");
    return this.usersService.updateRole(id, data.role);
  }

  @Patch(":id/state")
  @Admin()
  @ApiResponse({type: MessageResDto})
  updateState(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string, @Body() data: UpdateStateDto) {
    if (id === currentId) throw new ForbiddenException("You cannot change your own state");
    return this.usersService.updateState(id, data.isBlocked);
  }

  @Delete(":id")
  @Admin()
  @ApiResponse({type: MessageResDto})
  deleteUserById(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string) {
    if (id === currentId) throw new ForbiddenException("You cannot delete your own account from here");
    return this.usersService.remove(id);
  }

}
