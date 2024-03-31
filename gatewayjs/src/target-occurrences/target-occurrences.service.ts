import { Injectable } from '@nestjs/common';
import { CreateTargetOccurrenceDto } from './dto/create-target-occurrence.dto';
import { UpdateTargetOccurrenceDto } from './dto/update-target-occurrence.dto';

@Injectable()
export class TargetOccurrencesService {
  create(createTargetOccurrenceDto: CreateTargetOccurrenceDto) {
    return 'This action adds a new targetOccurrence';
  }

  findAll() {
    return `This action returns all targetOccurrences`;
  }

  findOne(id: number) {
    return `This action returns a #${id} targetOccurrence`;
  }

  update(id: number, updateTargetOccurrenceDto: UpdateTargetOccurrenceDto) {
    return `This action updates a #${id} targetOccurrence`;
  }

  remove(id: number) {
    return `This action removes a #${id} targetOccurrence`;
  }
}
