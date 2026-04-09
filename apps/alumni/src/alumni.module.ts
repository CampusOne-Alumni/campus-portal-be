import { Module } from '@nestjs/common';
import { AlumniController } from './alumni.controller';
import { AlumniService } from './alumni.service';

@Module({
  imports: [],
  controllers: [AlumniController],
  providers: [AlumniService],
})
export class AlumniModule {}
