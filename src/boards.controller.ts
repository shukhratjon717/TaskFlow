import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtGuard } from './jwt.guard';

@UseGuards(JwtGuard)
@Controller('boards')
export class BoardsController {
  constructor(@InjectModel('Board') private boardModel: Model<any>) {}

  @Post()
  async create(@Body() body: any, @Req() req: any) {
    return await this.boardModel.create({
      title: body.title,
      userId: req.user.id,
    });
  }

  @Delete(':id')
async deleteBoard(@Param('id') id: string) {
  return this.boardModel.findByIdAndDelete(id);
}

@Put(':id')
async updateBoard(@Param('id') id: string, @Body() body) {
  return this.boardModel.findByIdAndUpdate(id, body, { new: true });
}

  @Get()
  async findAll(@Req() req: any) {
    return await this.boardModel.find({
      userId: req.user.id,
    });
  }
}

