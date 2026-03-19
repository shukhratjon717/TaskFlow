import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel('User') private userModel: Model<any>,
    private jwtService: JwtService,
  ) {}

  // 🔐 REGISTER
  async register(body: any) {
    const user = await this.userModel.create({
      email: body.email,
      password: body.password,
    });

    return {
      access_token: this.jwtService.sign({
        id: user._id,      // 🔥 MUHIM
        email: user.email,
      }),
    };
  }

  // 🔐 LOGIN
  async login(body: any) {
    const user = await this.userModel.findOne({
      email: body.email,
      password: body.password,
    });

    if (!user) {
      return { error: 'User not found' };
    }

    return {
      access_token: this.jwtService.sign({
        id: user._id,      // 🔥 MUHIM
        email: user.email,
      }),
    };
  }
}