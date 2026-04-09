import { Injectable } from '@nestjs/common';

@Injectable()
export class GraduationService {
  getHello(): string {
    return 'Hello World!';
  }
}
