import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Like } from '../likes/entities/like.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class LikeService {
  constructor(
    @InjectRepository(Like) private readonly likeRepository: Repository<Like>,
  ) {}

  private async isLikedByUser(
    userId: number,
    tweetId: number,
  ): Promise<boolean> {
    const count = await this.likeRepository.count({
      where: { userId, tweetId },
    });
    return count > 0;
  }

  async likeATweet(userId: number, tweetId: number): Promise<Like> {
    const isLiked = await this.isLikedByUser(userId, tweetId);
    if (isLiked) throw new BadRequestException('Tweet is already liked!');

    const like = this.likeRepository.create({ userId, tweetId });
    return this.likeRepository.save(like);
    }
    
    async unlikeATweet(userId: number, tweetId: number): Promise<void> {
        const result = await this.likeRepository.delete({ userId, tweetId });
        if (result.affected === 0) throw new NotFoundException("Like not found!");
    }

    async getLikeCount(tweetId: number): Promise<number> {
        return this.likeRepository.count({ where: { tweetId } });
    }

    async checkIfLiked(userId: number, tweetId: number): Promise<boolean> {
        return this.isLikedByUser(userId, tweetId);
    }

    async getUserLikes(userId: number): Promise<Like[]> {
        return this.likeRepository.find({ where: { userId } });
    }
}
