import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodoModule } from './modules/todo/todo.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'nest_todo',
      autoLoadEntities: true, // It automatically loads every entity class that’s
      // registered inside any module using TypeOrmModule.forFeature([...]). Meaning:
      // You don’t need to manually add entities inside forRoot({ entities: [...] }).
      synchronize: true, // for dev only
    }),
    TodoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
