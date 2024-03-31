import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { RejectedContentsService } from "./rejected-contents.service";
import { CreateRejectedContentDto } from "./dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "./dto/update-rejected-content.dto";

@Controller("rejected-contents")
export class RejectedContentsController {
  constructor(
    private readonly rejectedContentsService: RejectedContentsService,
  ) {}

  @Post()
  create(@Body() createRejectedContentDto: CreateRejectedContentDto) {
    return this.rejectedContentsService.create(createRejectedContentDto);
  }

  @Get()
  findAll() {
    return this.rejectedContentsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.rejectedContentsService.findOne(+id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateRejectedContentDto: UpdateRejectedContentDto,
  ) {
    return this.rejectedContentsService.update(+id, updateRejectedContentDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.rejectedContentsService.remove(+id);
  }
}
