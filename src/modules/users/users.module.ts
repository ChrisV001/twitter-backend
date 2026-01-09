import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { UserController } from "./users.controller";
import { UserService } from "./users.service";
import { Module } from "@nestjs/common";
import { Follow } from "../follows/entities/follow.entity";

@Module({
  imports: [TypeOrmModule.forFeature([User, Follow])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UsersModule {}