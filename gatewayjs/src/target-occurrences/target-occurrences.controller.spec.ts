import { Test, TestingModule } from '@nestjs/testing';
import { TargetOccurrencesController } from './target-occurrences.controller';
import { TargetOccurrencesService } from './target-occurrences.service';

describe('TargetOccurrencesController', () => {
  let controller: TargetOccurrencesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TargetOccurrencesController],
      providers: [TargetOccurrencesService],
    }).compile();

    controller = module.get<TargetOccurrencesController>(TargetOccurrencesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
