import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './users.service';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@Controller('users')
// @UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getAllUsers() {
    return this.userService.findAll();
  }

  @Post('create')
  async createUser(@Body() body: any) {
    return this.userService.createUser({
      username: body.username,
      email: body.email,
      password: body.password,
      profileInfo: body.profileInfo,
    });
  }

  @Patch('me')
  async updateUser(@Req() req: any, @Body() body: any) {
    const userId = req.user.id;
    return this.userService.editUser(userId, {
      username: body.username,
      email: body.email,
      password: body.password,
      profileInfo: body.profileInfo,
    });
  }

  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) userId: number) {
    return this.userService.deleteUser(userId);
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) userId: number) {
    return await this.userService.findById(userId);
  }

  @Get('username/:username')
  async getUserByUsername(@Param('username') username: string) {
    return await this.userService.findByUsername(username);
  }

  @Get('profile/:id')
  async getProfile(@Req() req: any, @Param('id', ParseIntPipe) userId: number) {
    const viewerId = req.user.id;
    return this.userService.getProfile(userId, viewerId);
  }
}
