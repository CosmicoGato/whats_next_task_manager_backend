import { Module } from '@nestjs/common';
import { SeederService } from './seeder.service.js';
import { SeederController } from './seeder.controller.js';
import { AuthModule } from '../auth/auth.module.js';
import { ProjectsModule } from '../projects/projects.module.js';

@Module({
  controllers: [SeederController],
  providers: [SeederService],
  imports: [
    AuthModule,
    ProjectsModule
  ]
})
export class SeederModule {}
