import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { TrainDatasService } from "./train-datas.service";
import { CreateTrainDataDto } from "./dto/create-train-data.dto";
import { UpdateTrainDataDto } from "./dto/update-train-data.dto";

@Controller("train-datas")
export class TrainDatasController {
  constructor(private readonly trainDatasService: TrainDatasService) {}

  @Post()
  create(@Body() createTrainDataDto: CreateTrainDataDto) {
    return this.trainDatasService.create(createTrainDataDto);
  }

  @Get()
  findAll() {
    return this.trainDatasService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.trainDatasService.findOne(+id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateTrainDataDto: UpdateTrainDataDto,
  ) {
    return this.trainDatasService.update(+id, updateTrainDataDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.trainDatasService.remove(+id);
  }
}
