import { Controller, Get } from '@nestjs/common';
import { GraduationService } from './graduation.service';

@Controller()
export class GraduationController {
  constructor(private readonly graduationService: GraduationService) {}

  @Get()
  getHello(): string {
    return this.graduationService.getHello();
  }
}
