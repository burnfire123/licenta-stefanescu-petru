import { Test, TestingModule } from '@nestjs/testing';
import { ContentFiltersService } from './content-filters.service';

describe('ContentFiltersService', () => {
  let service: ContentFiltersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ContentFiltersService],
    }).compile();

    service = module.get<ContentFiltersService>(ContentFiltersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
