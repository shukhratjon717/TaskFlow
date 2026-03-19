import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config'; // 🔥
import { AuthModule } from './auth.module';
import { BoardsModule } from './boards.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // 🔥 ENG MUHIM

    MongooseModule.forRoot(process.env.MONGO_URI!), // 🔥 endi ishlaydi

    AuthModule,
    BoardsModule,
  ],
})
export class AppModule {}