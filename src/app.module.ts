import { Module } from '@nestjs/common';
import { UserController, articleController, categoryController, commentController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [],
  controllers: [UserController, articleController, categoryController, commentController],
  providers: [AppService],
})
export class AppModule {}
