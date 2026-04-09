import { Controller, Get } from '@nestjs/common';
import { AlumniService } from './alumni.service';

@Controller()
export class AlumniController {
  constructor(private readonly alumniService: AlumniService) {}

  @Get()
  getHello(): string {
    return this.alumniService.getHello();
  }
}
