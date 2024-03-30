import { Test, TestingModule } from '@nestjs/testing';
import { ContentFiltersController } from './content-filters.controller';
import { ContentFiltersService } from './services/content-filters.service';

describe('ContentFiltersController', () => {
  let controller: ContentFiltersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContentFiltersController],
      providers: [ContentFiltersService],
    }).compile();

    controller = module.get<ContentFiltersController>(ContentFiltersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
