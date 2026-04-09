import { Test, TestingModule } from '@nestjs/testing';
import { GraduationController } from './graduation.controller';
import { GraduationService } from './graduation.service';

describe('GraduationController', () => {
  let graduationController: GraduationController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [GraduationController],
      providers: [GraduationService],
    }).compile();

    graduationController = app.get<GraduationController>(GraduationController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(graduationController.getHello()).toBe('Hello World!');
    });
  });
});
