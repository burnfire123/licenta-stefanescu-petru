import { Module } from '@nestjs/common';
import { ContentFiltersService } from './services/content-filters.service';
import { ContentFiltersController } from './content-filters.controller';

@Module({
  controllers: [ContentFiltersController],
  providers: [ContentFiltersService],
})
export class ContentFiltersModule {}
