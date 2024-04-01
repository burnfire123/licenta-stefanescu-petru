import { Module } from "@nestjs/common";
import { TrainDatasService } from "./train-datas.service";
import { TrainDatasController } from "./train-datas.controller";

@Module({
  controllers: [TrainDatasController],
  providers: [TrainDatasService],
})
export class TrainDatasModule {}
