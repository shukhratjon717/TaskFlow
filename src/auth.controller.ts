import { Controller, Post, Body } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as jwt from 'jsonwebtoken';
import * as bcrypt from 'bcrypt';

@Controller('auth')
export class AuthController {
  constructor(@InjectModel('User') private userModel: Model<any>) {}

  @Post('register')
  async register(@Body() body: any) {
    const hashed = await bcrypt.hash(body.password, 10);

    await this.userModel.create({
      email: body.email,
      password: hashed,
    });

    return { message: 'User created' };
  }

  @Post('login')
  async login(@Body() body: any) {
    const user = await this.userModel.findOne({ email: body.email });

    if (!user) {
      return { message: 'User not found' };
    }

    const match = await bcrypt.compare(body.password, user.password);

    if (!match) {
      return { message: 'Wrong password' };
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET!,
      { expiresIn: '1d' },
    );

    return { token };
  }
}