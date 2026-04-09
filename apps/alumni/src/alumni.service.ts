import { Injectable } from '@nestjs/common';

@Injectable()
export class AlumniService {
  getHello(): string {
    return 'Hello World!';
  }
}
