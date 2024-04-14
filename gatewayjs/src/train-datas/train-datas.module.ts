import { Module } from "@nestjs/common";
import { TrainDatasController } from "./controllers/train-datas.controller";
import { TrainDataService } from "./services/train-datas.service";

@Module({
	controllers: [TrainDatasController],
	providers: [TrainDataService],
	imports: [
	],
})
export class TrainDatasModule { }
