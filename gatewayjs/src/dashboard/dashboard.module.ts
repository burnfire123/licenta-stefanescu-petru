import { Module } from '@nestjs/common';
import { DashboardController } from './controllers/dashboard.controller';
import { DashboardService } from './services/dashboard.service';
import { PublicationsModule } from '../publications/publications.module';
import { ArticlesModule } from '../articles/articles.module';
import { ContentFiltersModule } from '../content-filters/content-filters.module';
import { CrawlersModule } from '../crawlers/crawlers.module';
import { TrainDatasModule } from '../train-datas/train-datas.module';
import { LearnersModule } from '../learners/learners.module';

@Module({
  controllers: [DashboardController],
  imports: [
    PublicationsModule,
    ArticlesModule,
    ContentFiltersModule,
    CrawlersModule,
    TrainDatasModule,
    LearnersModule,
  ],
  providers: [DashboardService]
})
export class DashboardModule { }
