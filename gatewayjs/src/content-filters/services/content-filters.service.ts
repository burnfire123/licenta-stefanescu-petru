import { Injectable } from '@nestjs/common';
import { CreateContentFilterDto } from '../dto/create-content-filter.dto';
import { UpdateContentFilterDto } from '../dto/update-content-filter.dto';

@Injectable()
export class ContentFiltersService {
  create(createContentFilterDto: CreateContentFilterDto) {
    return 'This action adds a new contentFilter';
  }

  findAll() {
    return `This action returns all contentFilters`;
  }

  findOne(id: number) {
    return `This action returns a #${id} contentFilter`;
  }

  update(id: number, updateContentFilterDto: UpdateContentFilterDto) {
    return `This action updates a #${id} contentFilter`;
  }

  remove(id: number) {
    return `This action removes a #${id} contentFilter`;
  }
}
