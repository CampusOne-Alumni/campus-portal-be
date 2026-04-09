import { Test, TestingModule } from '@nestjs/testing';
import { AlumniController } from './alumni.controller';
import { AlumniService } from './alumni.service';

describe('AlumniController', () => {
  let alumniController: AlumniController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AlumniController],
      providers: [AlumniService],
    }).compile();

    alumniController = app.get<AlumniController>(AlumniController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(alumniController.getHello()).toBe('Hello World!');
    });
  });
});
