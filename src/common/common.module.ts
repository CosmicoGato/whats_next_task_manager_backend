import { Module } from '@nestjs/common';
import { DatabaseHelpers } from './providers/database-helpers.js';
import { DateService } from './services/index.js';

@Module({
  providers: [DatabaseHelpers, DateService],
  exports: [DatabaseHelpers, DateService]
})
export class CommonModule { }
