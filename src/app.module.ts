import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { CommonModule } from './common/common.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { SeederModule } from './seeder/seeder.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { EmailsModule } from './emails/emails.module.js';
import { CommentsModule } from './comments/comments.module.js';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +(process.env.DB_PORT ?? 5432),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: process.env.APP_ENV == 'dev' ? true : false,
      synchronize: process.env.APP_ENV == 'dev' ? true : false,
    }),
    CommonModule,
    AuthModule,
    ProjectsModule,
    SeederModule,
    TasksModule,
    EmailsModule,
    CommentsModule,
  ],
})
export class AppModule { }
