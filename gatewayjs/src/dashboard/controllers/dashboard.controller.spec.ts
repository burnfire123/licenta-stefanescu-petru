import { Test, TestingModule } from '@nestjs/testing';
import { DashboardController } from './dashboard.controller';
import { IDashboardController } from './dashboard.controller.interface';
import { DatabaseService } from '../../database/database.service';
import { INestApplication } from '@nestjs/common';
import { DashboardModule } from '../dashboard.module';
import { faker } from '@faker-js/faker';
import { mockContentFilter, mockLearner, mockTrainData } from '../../utils/test/testUtils';

describe('DashboardController', () => {
  let controller: IDashboardController;
  let databaseService: DatabaseService;
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [DashboardModule],
    }).compile();

    controller = module.get<DashboardController>(DashboardController);
    databaseService = module.get<DatabaseService>(DatabaseService);
    app = module.createNestApplication();

  });

  afterAll(async () => {
    await databaseService.$disconnect();
    await app.close();
  });
  beforeEach(async () => {
    await databaseService.clearDatabase();
  });
  afterEach(async () => {
    await databaseService.clearDatabase();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('Get statistics', () => {
    it('When there are no entities in the app, the counts should be 0', async () => {
      const result = await controller.getStatistics();
      expect(Object.values(result.counts).some(count => count !== 0)).toBe(false);
    });

    it('When there are some entities added, they should be counted', async () => {
      const howMany = faker.number.int(20);
      for (let i = 0; i < howMany; i++) {
        await mockLearner(databaseService);
        await mockContentFilter(databaseService);
        await mockTrainData(databaseService);
      }
      const { counts: { articles, contentFilters, crawlers, learners, publications, trainingData } } = await controller.getStatistics();
      expect(articles).toBe(howMany);
      expect(contentFilters).toBe(howMany);
      expect(crawlers).toBe(howMany);
      expect(learners).toBe(howMany);
      expect(publications).toBe(howMany);
      expect(trainingData).toBe(howMany);
    })
  });
});
