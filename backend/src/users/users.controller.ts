import { BadRequestException, Body, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, Param, ParseFilePipe, ParseIntPipe, ParseUUIDPipe, Patch, Put, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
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
import { TotalUsersResDto } from "./dtos/get-users.dto.js";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";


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

  @Get()
  @ApiResponse({ type: UserResDto})
  getUsersByQuery(
    @User("id") id: string,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query("q") q?: string,
  ) {
    if (!q) return [];
    if (page <= 0) throw new BadRequestException("Validation failed (must be greater than 0)");
    return this.usersService.getUsersByQuery(q, page, id);
  }

  @Get("number-users")
  @ApiResponse({ type: TotalUsersResDto})
  numberOfUsersByQuery(@User("id") id: string, @Query('q') q?: string) {
    if (!q) return 0;
    return this.usersService.numberOfUsersByQuery(q, id);
  }

  @Put("me/avatar")
  @UseInterceptors(FileInterceptor('avatar', {
    storage: memoryStorage(),
    limits: {
      fileSize: 2 * 1024 * 1024,
      fields: 0
    }
  }))
  uploadAvatar(
    @UploadedFile(ParseFilePipe) avatar: Express.Multer.File,
    @User('id') userId: string
  ){
    return this.usersService.uploadAvatarBy(avatar, userId);
  }

  @Delete("me/avatar")
  resetAvatar(
    @User('id') userId: string
  ){
    return this.usersService.resetAvatarBy(userId);
  }
}
