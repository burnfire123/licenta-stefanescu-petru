import { Module } from "@nestjs/common";
import { ArticlesModule } from "../articles/articles.module";
import { DatabaseModule } from "../database/database.module";
import { TrainDatasController } from "./controllers/train-datas.controller";
import { TrainDataRepository } from "./repositories/train-data.repository";
import { TrainDataService } from "./services/train-datas.service";

@Module({
	controllers: [TrainDatasController],
	providers: [TrainDataService, TrainDataRepository],
	imports: [
		DatabaseModule,
		ArticlesModule,
	],
})
export class TrainDatasModule { }
