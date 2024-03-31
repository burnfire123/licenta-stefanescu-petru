import { Test, TestingModule } from '@nestjs/testing';
import { TargetOccurrencesService } from './target-occurrences.service';

describe('TargetOccurrencesService', () => {
  let service: TargetOccurrencesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TargetOccurrencesService],
    }).compile();

    service = module.get<TargetOccurrencesService>(TargetOccurrencesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
