import { InjectRepository } from '@nestjs/typeorm';
import { Tweet, TweetType } from './entities/tweet.entity';
import { In, Repository } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Follow } from '../follows/entities/follow.entity';

@Injectable()
export class TweetService {
  constructor(
    @InjectRepository(Tweet) private repo: Repository<Tweet>,
    @InjectRepository(Follow) private followsRepo: Repository<Follow>,
  ) {}

  async tweet(userId: number, content: string) {
    const tweet = this.repo.create({ userId, content });
    return this.repo.save(tweet);
  }

  async getFeed(currentUserId: number) {
    const follows = await this.followsRepo.find({
      where: { followerId: currentUserId },
      select: { followingId: true },
    });

    const authorIds = follows.map((f) => f.followingId);
    authorIds.push(currentUserId);

    return this.repo.find({
      where: { userId: In(authorIds) },
      order: { createdAt: 'DESC' },
      take: 50,
      relations: ['author'],
    });
  }

  async editTweet(tweetId: number, userId: number, newContent: string) {
    const tweet = await this.repo.findOne({ where: { id: tweetId, userId } });

    if (!tweet) {
      throw new Error('Tweet not found or you do not own this tweet');
    }

    tweet.content = newContent;
    return this.repo.save(tweet);
  }

  async deleteTweet(tweetId: number, userId: number) {
    const tweet = this.repo.findOne({ where: { id: tweetId, userId } });

    if (!tweet) {
      throw new Error('Tweet not found or you do not own this tweet!');
    }

    await this.repo.delete(tweetId);
    return { delete: true };
  }

  async retweet(userId: number, originalTweetId: number) {
    const original = await this.repo.findOne({
      where: { id: originalTweetId },
    });
    if (!original) {
      throw new NotFoundException('Original tweet not found!');
    }

    if (
      original.type !== TweetType.TWEET &&
      original.type !== TweetType.QUOTE
    ) {
      throw new BadRequestException(
        'You can only retweet original/quote tweets!',
      );
    }

    if (userId === original.userId) {
      throw new BadRequestException('Cannot retweet your own tweet!');
    }

    const rt = this.repo.create({
      userId,
      type: TweetType.RETWEET,
      originalTweetId,
      content: null,
    });

    try {
      return await this.repo.save(rt);
    } catch (e) {
      throw new BadRequestException('Already retweeted');
    }
  }

  async quoteRetweet(userId: number, originalTweetId: number, content: string) {
    const original = await this.repo.find({ where: { id: originalTweetId } });
    if (!original) {
      throw new NotFoundException('Original tweet not found!');
    }

    const qt = this.repo.create({
      userId,
      type: TweetType.QUOTE,
      originalTweetId,
      content,
    });

    try {
      return await this.repo.save(qt);
    } catch (e) {
      throw new BadRequestException('Already quotes/retweeted');
    }
  }
}
