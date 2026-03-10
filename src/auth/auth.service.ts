import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PREDEFINED_USERS, PreDefinedUser } from './users';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  validateUser(username: string, password: string): PreDefinedUser | null {
    const user = PREDEFINED_USERS.find(
      (u) => u.username === username && u.password === password,
    );
    return user || null;
  }

  login(username: string, password: string): { access_token: string; role: string } {
    const user = this.validateUser(username, password);
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const payload = { sub: user.id, username: user.username, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      role: user.role,
    };
  }
}