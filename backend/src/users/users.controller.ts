import { BadRequestException, Body, Controller, DefaultValuePipe, Delete, ForbiddenException, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Query } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { User } from "../auth/decorator/user.decorator.js";
import { UpdateUserDto } from "./dtos/update-user.dto.js";
import { UpdateRoleDto } from "./dtos/update-role.dto.js";
import { Admin } from "../auth/decorator/admin.decorator.js";
import { UpdatePassDto } from "./dtos/update-pass.dto.js";
import { UpdateStateDto } from "./dtos/update-state.dto.js";
import { ApiResponse } from "@nestjs/swagger";
import { GetUsersResDto, TotalUsersResDto } from "./dtos/get-users.dto.js";

@Controller("users")
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) { }

  @Get("me")
  getCurrent(@User("id") id: string) {
    return this.usersService.findById(id);
  }

  @Patch("me")
  updateCurrentData(@User("id") id: string, @Body() data: UpdateUserDto) {
    return this.usersService.updateData(id, data);
  }

  @Patch("me/password")
  updateCurrentPass(@User("id") id: string, @Body() data: UpdatePassDto) {
    return this.usersService.updatePassword(id, data);
  }

  @Delete("me")
  deleteCurrent(@User("id") id: string) {
    return this.usersService.remove(id);
  }

  @Patch(":id/role")
  @Admin()
  updateRole(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string, @Body() data: UpdateRoleDto) {
    if (id === currentId) throw new ForbiddenException("You cannot change your own role");
    return this.usersService.updateRole(id, data.role);
  }

  @Patch(":id/state")
  @Admin()
  updateState(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string, @Body() data: UpdateStateDto) {
    if (id === currentId) throw new ForbiddenException("You cannot change your own state");
    return this.usersService.updateState(id, data.isBlocked);
  }

  @Delete(":id")
  @Admin()
  deleteUserById(@User("id") currentId: string, @Param("id", ParseUUIDPipe) id: string) {
    if (id === currentId) throw new ForbiddenException("You cannot delete your own account from here");
    return this.usersService.remove(id);
  }

  @Get()
  @ApiResponse({ type: GetUsersResDto})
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
}
