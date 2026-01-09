import { Like } from '../likes/entities/like.entity';
import { LikesController } from './likes.controller';
import { LikeService } from './likes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

@Module({
  imports: [TypeOrmModule.forFeature([Like])],
  controllers: [LikesController],
  providers: [LikeService],
  exports: [LikeService],
})
export class LikesModule {}
