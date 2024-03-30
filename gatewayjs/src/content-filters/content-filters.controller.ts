import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ContentFiltersService } from './services/content-filters.service';
import { CreateContentFilterDto } from './dto/create-content-filter.dto';
import { UpdateContentFilterDto } from './dto/update-content-filter.dto';

@Controller('content-filters')
export class ContentFiltersController {
  constructor(private readonly contentFiltersService: ContentFiltersService) {}

  @Post()
  create(@Body() createContentFilterDto: CreateContentFilterDto) {
    return this.contentFiltersService.create(createContentFilterDto);
  }

  @Get()
  findAll() {
    return this.contentFiltersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contentFiltersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateContentFilterDto: UpdateContentFilterDto) {
    return this.contentFiltersService.update(+id, updateContentFilterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.contentFiltersService.remove(+id);
  }
}
