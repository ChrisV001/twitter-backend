import { Like } from 'src/modules/likes/entities/like.entity';
import { User } from 'src/modules/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

export enum TweetType {
  TWEET = 'TWEET',
  RETWEET = 'RETWEET',
  QUOTE = 'QUOTE',
}

@Entity('tweets')
@Index(['userId', 'originalTweetId', 'type'], { unique: true })
export class Tweet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: TweetType, default: TweetType.TWEET })
  type: TweetType;

  @Column({ type: 'text', nullable: true })
  content: string | null;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  author: User;

  @Column()
  @Index()
  userId: number;

  @Column({ nullable: true })
  originalTweetId: number | null;

  @ManyToOne(() => Tweet, (t) => t.children, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'originalTweetId' })
  originalTweet: Tweet | null;

  @OneToMany(() => Tweet, (t) => t.originalTweet)
  children: Tweet[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ type: 'int', default: 0 })
  likesCount: number;

  @OneToMany(() => Like, (like) => like.tweet)
  likes: Like[];
}
