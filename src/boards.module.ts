import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BoardsController } from './boards.controller';
import { Schema } from 'mongoose';

const BoardSchema = new Schema({
  title: String,
  userId: String,
});

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Board', schema: BoardSchema },
    ]),
  ],
  controllers: [BoardsController],
})
export class BoardsModule {}