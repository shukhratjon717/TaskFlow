import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtGuard } from './jwt.guard';

@UseGuards(JwtGuard)
@Controller('tasks')
export class TasksController {
  constructor(@InjectModel('Task') private taskModel: Model<any>) {}

  // ✅ CREATE TASK
  @Post()
  async create(@Body() body, @Req() req) {
    return await this.taskModel.create({
      title: body.title,
      description: body.description,
      boardId: body.boardId,
      userId: req.user.id,
    });
  }

  // ✅ GET TASKS BY BOARD
  @Get(':boardId')
  async getByBoard(@Param('boardId') boardId: string) {
    return await this.taskModel.find({ boardId });
  }

  // ✅ UPDATE STATUS (drag-drop uchun kerak)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body) {
    return await this.taskModel.findByIdAndUpdate(
      id,
      { ...body },
      { new: true },
    );
  }

  // ✅ DELETE
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.taskModel.findByIdAndDelete(id);
    return { message: 'Deleted' };
  }
}