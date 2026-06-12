import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcryptjs';
import { SafeUser, UsersService } from '../users/users.service';
import { LoginAuthDto, RegisterAuthDto } from './dto/create-auth.dto';

type AuthResponse = {
  access_token: string;
  user: SafeUser;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerAuthDto: RegisterAuthDto): Promise<AuthResponse> {
    const user = await this.usersService.create(registerAuthDto);

    return this.buildAuthResponse(user);
  }

  async login(loginAuthDto: LoginAuthDto): Promise<AuthResponse> {
    const user = await this.usersService.findByEmailWithPassword(
      loginAuthDto.email,
    );

    if (!user) {
      throw new UnauthorizedException('E-mail ou senha invalidos');
    }

    const passwordMatches = await compare(loginAuthDto.password, user.password);

    if (!passwordMatches) {
      throw new UnauthorizedException('E-mail ou senha invalidos');
    }

    return this.buildAuthResponse({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      city: user.city,
      state: user.state,
      zip: user.zip,
      cpf: user.cpf,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  private buildAuthResponse(user: SafeUser): AuthResponse {
    const payload = { sub: user.id, email: user.email };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
