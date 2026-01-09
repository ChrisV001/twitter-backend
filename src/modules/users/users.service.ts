import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { Follow } from '../follows/entities/follow.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
    @InjectRepository(Follow) private readonly followsRepo: Repository<Follow>,
  ) {}

  async findAll() {
    return await this.usersRepo.find({
      select: ['id', 'username', 'email', 'profileInfo', 'createdAt'],
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: number) {
    const user = await this.usersRepo.findOne({
      where: { id },
      select: ['id', 'username', 'email', 'profileInfo', 'createdAt'],
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByUsername(username: string) {
    return this.usersRepo.findOne({ where: { username } });
  }

  async findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  async getProfile(userId: number, viewerId?: number) {
    const user = await this.findById(userId);

    const [followersCount, followingCount] = await Promise.all([
      this.followsRepo.count({ where: { followingId: userId } }),
      this.followsRepo.count({ where: { followerId: userId } }),
    ]);

    let isFollowingByViewer = false;
    if (viewerId && viewerId !== userId) {
      isFollowingByViewer =
        (await this.followsRepo.count({
          where: { followerId: viewerId, followingId: userId },
        })) > 0;
    }

    return {
      ...user,
      followersCount,
      followingCount,
      isFollowingByViewer,
    };
  }

  async createUser(input: CreateUserInput) {
    const username = input.username?.trim();
    const email = input.email?.trim().toLowerCase();

    const missingFields = !username
      ? 'username'
      : !email
        ? 'email'
        : !input.password
          ? 'password'
          : null;

    switch (missingFields) {
      case 'username':
        throw new BadRequestException('Username is required!');
      case 'email':
        throw new BadRequestException('Email is required!');
      case 'password':
        throw new BadRequestException('Password is required!');
    }

    const [usernameTaken, emailTaken] = await Promise.all([
      this.usersRepo.findOne({ where: { username } }),
      this.usersRepo.findOne({ where: { email } }),
    ]);

    if (usernameTaken) throw new BadRequestException('Username already taken');
    if (emailTaken) throw new BadRequestException('Email already taken');

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = this.usersRepo.create({
      username,
      email,
      password: hashedPassword,
      profileInfo: input.profileInfo ?? '',
    });

    const saved = await this.usersRepo.save(user);

    const { password, ...safe } = saved as any;
    return safe;
  }

  async editUser(userId: number, input: EditUserInput) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found!');

    if (input.username && input.username !== user.username) {
      const exists = await this.usersRepo.findOne({
        where: { username: input.username },
      });
      if (exists) throw new BadRequestException('Username already taken');
      user.username = input.username;
    }

    if (input.email && input.email !== user.email) {
      const exists = await this.usersRepo.findOne({
        where: { email: input.email },
      });
      if (exists) throw new BadRequestException('Email already taken!');
      user.email = input.email;
    }

    if (input.profileInfo) user.profileInfo = input.profileInfo;

    if (input.password) user.password = await bcrypt.hash(input.password, 10);

    await this.usersRepo.save(user);

    const { password, ...safe } = user as any;
    return safe;
  }

  async deleteUser(userId: number) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found!');

    await this.usersRepo.delete(userId);

    return { status: 'Deleted Successfully.' };
  }

  async findByEmailWithPassword(email: string) {
    return this.usersRepo
      .createQueryBuilder('user')
      .where('user.email = :email', { email })
      .addSelect('user.password')
      .getOne();
  }
}

type EditUserInput = {
  username?: string;
  email?: string;
  password?: string;
  profileInfo?: string;
};

type CreateUserInput = {
  username: string;
  email: string;
  password: string;
  profileInfo?: string;
};
