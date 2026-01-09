import { TypeOrmModule } from '@nestjs/typeorm';
import { Tweet } from './entities/tweet.entity';
import { TweetsController } from './tweets.controller';
import { TweetService } from './tweets.service';
import { Module } from '@nestjs/common';
import { Follow } from '../follows/entities/follow.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tweet, Follow])],
  controllers: [TweetsController],
  providers: [TweetService],
  exports: [TweetService],
})
export class TweetsModule {}
