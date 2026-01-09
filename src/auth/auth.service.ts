import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/modules/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.userService.findByEmailWithPassword(email);
    if (!user) throw new UnauthorizedException('Invalid credentials.');

    const passMatch = await bcrypt.compare(password, user.password);
    if (!passMatch) throw new UnauthorizedException('Invalid credentials.');

    const payload = { sub: user.id, username: user.username };

    return {
      token: this.jwtService.sign(payload),
      userId: user.id,
      username: user.username,
    };
  }
}
