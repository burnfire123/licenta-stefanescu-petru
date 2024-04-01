import { Injectable } from "@nestjs/common";
import { CreateTrainDataDto } from "./dto/create-train-data.dto";
import { UpdateTrainDataDto } from "./dto/update-train-data.dto";

@Injectable()
export class TrainDatasService {
  create(createTrainDataDto: CreateTrainDataDto) {
    return "This action adds a new trainData";
  }

  findAll() {
    return `This action returns all trainDatas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} trainData`;
  }

  update(id: number, updateTrainDataDto: UpdateTrainDataDto) {
    return `This action updates a #${id} trainData`;
  }

  remove(id: number) {
    return `This action removes a #${id} trainData`;
  }
}
