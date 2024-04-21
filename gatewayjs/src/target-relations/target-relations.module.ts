import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { TargetRelationRepository } from './repositories/target-relation.repository';

@Module({
  providers: [TargetRelationRepository],
  imports: [
    DatabaseModule
  ],
  exports: [
    TargetRelationRepository
  ]
})
export class TargetRelationsModule { }
