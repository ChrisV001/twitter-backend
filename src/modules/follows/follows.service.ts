import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Follow } from './entities/follow.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FollowService {
  constructor(@InjectRepository(Follow) private repo: Repository<Follow>) {}

  async follow(followerId: number, followingId: number) {
    if (followerId === followingId)
      throw new BadRequestException('Cannot follow yourself!');

    await this.repo
      .createQueryBuilder()
      .insert()
      .into(Follow)
      .values({ followerId, followingId })
      .orIgnore()
      .execute();

    return { ok: true };
  }

  async unfollow(followerId: number, followingId: number) {
    this.repo.delete({ followingId, followerId });
    return { ok: true };
  }

  async isFollowing(followerId: number, followingId: number) {
    const count = await this.repo.count({ where: { followerId, followingId } });
    return count > 0;
  }

  async followingCount(userId: number): Promise<number> {
    return this.repo.count({ where: { followerId: userId } });
  }

  async followersCount(userId: number): Promise<number> {
    return this.repo.count({ where: { followerId: userId } });
    }
    
    
}
