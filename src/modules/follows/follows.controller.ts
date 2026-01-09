import {
  Controller,
  Param,
  Post,
  Req,
  Delete,
  Get,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { FollowService } from './follows.service';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class FollowsController {
  constructor(private readonly followsService: FollowService) {}

  @Post(':id/follow')
  follow(@Req() req: any, @Param('id', ParseIntPipe) targetUserId: number) {
    return this.followsService.follow(req.user.id, targetUserId);
  }

  @Delete(':id/follow')
  unfollow(@Req() req: any, @Param('id', ParseIntPipe) targetUserId: number) {
    return this.followsService.unfollow(req.user.id, targetUserId);
  }

  @Get(':id/followers/count')
  followersCount(@Param('id', ParseIntPipe) userId: number) {
    return this.followsService
      .followersCount(userId)
      .then((count) => ({ count }));
  }

  @Get(':id/following/count')
  followingCount(@Param('id', ParseIntPipe) userId: number) {
    return this.followsService
      .followingCount(userId)
      .then((count) => ({ count }));
  }

  @Get(':id/is-following/:targetId')
  async isFollowing(
    @Param('id', ParseIntPipe) userId: number,
    @Param('targetId', ParseIntPipe) targetUserId: number,
  ) {
    return {
      isFollowing: await this.followsService.isFollowing(userId, targetUserId),
    };
  }
}
