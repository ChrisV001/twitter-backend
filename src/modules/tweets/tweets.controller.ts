import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  Get,
  UseGuards,
} from '@nestjs/common';
import { TweetService } from './tweets.service';
import { JwtAuthGuard } from 'src/auth/auth.guard';

@Controller('tweets')
@UseGuards(JwtAuthGuard)
export class TweetsController {
  constructor(private readonly tweetsService: TweetService) {}

  @Post()
  createTweet(@Req() req: any, @Body('content') content: string) {
    return this.tweetsService.tweet(req.user.id, content);
  }

  @Get('feed')
  async getFeed(@Req() req: any) {
    return this.tweetsService.getFeed(req.user.id);
  }

  @Patch(':id')
  editTweet(
    @Req() req: any,
    @Param('id', ParseIntPipe) tweetId: number,
    @Body('content') content: string,
  ) {
    return this.tweetsService.editTweet(tweetId, req.user.id, content);
  }

  @Delete(':id')
  deleteTweet(@Req() req: any, @Param('id', ParseIntPipe) tweetId: number) {
    return this.tweetsService.deleteTweet(tweetId, req.user.id);
  }

  @Post(':id/retweet')
  retweet(@Req() req: any, @Param('id', ParseIntPipe) originalTweetId: number) {
    return this.tweetsService.retweet(req.user.id, originalTweetId);
  }

  @Post(':id/quote')
  quote(
    @Req() req: any,
    @Param('id', ParseIntPipe) originalTweetId: number,
    @Body('content') content: string,
  ) {
    return this.tweetsService.quoteRetweet(
      req.user.id,
      originalTweetId,
      content,
    );
  }
}
