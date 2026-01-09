import {
  Controller,
  Param,
  Request,
  Post,
  Delete,
  Get,
  Req,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { LikeService } from './likes.service';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@Controller('likes')
@UseGuards(JwtAuthGuard)
export class LikesController {
  constructor(private readonly likeService: LikeService) {}

  @Post('tweets/:id/like')
  likeTweet(@Req() req: any, @Param('id', ParseIntPipe) tweetId: number) {
    return this.likeService.likeATweet(req.user.id, tweetId);
  }

  @Delete('tweets/:id/like')
  unlikeTweet(@Req() req: any, @Param('id', ParseIntPipe) tweetId: number) {
    return this.likeService.unlikeATweet(req.user.id, tweetId);
  }

  @Get('tweets/:id/likes/count')
  getTweetLikeCount(@Param('id', ParseIntPipe) tweetId: number) {
    return this.likeService.getLikeCount(tweetId).then((count) => ({ count }));
  }

  @Get('tweets/:id/likes/me')
  async didILike(@Req() req: any, @Param('id', ParseIntPipe) tweetId: number) {
    const liked = await this.likeService.checkIfLiked(req.user.id, tweetId);
    return { liked };
  }

  @Get('users/me/likes')
  getMyLikes(@Req() req: any) {
    return this.likeService.getUserLikes(req.user.id);
  }
}
