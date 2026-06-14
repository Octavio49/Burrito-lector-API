import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Request, UseGuards } from "@nestjs/common";
import { ApiBadRequestResponse, ApiBearerAuth, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { UserService } from "./user.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { AuthGuard } from "src/auth/auth.guard";
import { RolesGuard } from "src/auth/roles.guard";
import { Roles } from "src/auth/roles.decorator";
import { Role } from "src/enum/role";
import { UserResponseDto } from "./dto/user-response.dto";

@ApiTags('User')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: 'Find all users', description: 'Requires ADMIN role' })
  @ApiOkResponse({ type: [UserResponseDto], description: 'List of all users' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Insufficient permissions' })
  @Roles(Role.ADMIN)
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @ApiOperation({ summary: 'Find an user by ID', description: 'You can only view your own data or you need to be an Admin' })
  @ApiOkResponse({ type: UserResponseDto, description: 'User found' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'You can only view your own data or you need to be an Admin' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
    //ParseIntPipe convierte el parámetro 'id' de string a number, y si no es un número válido, lanza una excepción automáticamente.
    return this.userService.findOne(id, req.user.id, req.user.role);
  }

  @ApiOperation({ summary: 'Update an user by ID', description: 'You can only update your own data or you need to be an Admin' })
  @ApiOkResponse({ type: UserResponseDto, description: 'User updated successfully' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiForbiddenResponse({ description: 'You can only update your own data or you need to be an Admin' })
  @ApiBadRequestResponse({description:"Missing fields, password length less than 8, or invalid email format"})
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto, @Request() req) {
    return this.userService.update(id, updateUserDto, req.user.id, req.user.role);
  }

  @ApiOperation({ summary: 'Make an user an Admin', description: 'You need to be Admin to perform this action' })
  @ApiOkResponse({ description: 'User promoted to Admin' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiForbiddenResponse({ description: 'You need to be Admin to perform this action' })
  @Roles(Role.ADMIN)
  @Patch(':id/make-admin')
  makeAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.userService.makeAdmin(id);
  }

  @ApiOperation({ summary: 'Make an user an Editor', description: 'You need to be Admin to perform this action' })
  @ApiOkResponse({ description: 'User promoted to Editor' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiForbiddenResponse({ description: 'You need to be Admin to perform this action' })
  @Roles(Role.ADMIN)
  @Patch(':id/make-editor')
  makeEditor(@Param('id', ParseIntPipe) id: number) {
    return this.userService.makeEditor(id);
  }

  @ApiOperation({ summary: 'Delete an user by ID', description: 'You can only delete your own account or you need to be an Admin' })
  @ApiOkResponse({ description: 'User deleted successfully' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiForbiddenResponse({ description: 'You can only delete your own account or you need to be an Admin' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.userService.remove(id, req.user.id, req.user.role);
  }
}