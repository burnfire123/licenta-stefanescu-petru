import { Module } from '@nestjs/common';
import { TargetOccurrencesService } from './target-occurrences.service';
import { TargetOccurrencesController } from './target-occurrences.controller';

@Module({
  controllers: [TargetOccurrencesController],
  providers: [TargetOccurrencesService],
})
export class TargetOccurrencesModule {}
