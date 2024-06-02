import { Inject, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { EVENT_NAMES } from "../../events/event-names";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataService } from "./train-data.service.interface";
import { TrainDataService } from "./train-datas.service";

@Injectable()
export class EventfulTrainDataService implements ITrainDataService {
	constructor(
		@Inject(TrainDataService) private readonly trainDataService: ITrainDataService,
		@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2
	) {

	}
	async create(data: CreateTrainDataDto): Promise<TrainData> {
		const result = await this.trainDataService.create(data);
		this.eventEmitter.emit(EVENT_NAMES.TRAIN_DATA.CREATE, {
			payload: result,
		});
		return result;
	}
	async update(id: string, data: UpdateTrainDataDto): Promise<TrainData> {
		const result = await this.trainDataService.update(id, data);
		this.eventEmitter.emit(EVENT_NAMES.TRAIN_DATA.UPDATE, {
			payload: result,
		});
		return result;
	}
	getAll(): Promise<TrainData[]> {
		return this.trainDataService.getAll();
	}
	findById(id: string): Promise<TrainData> {
		return this.trainDataService.findById(id);
	}
	async delete(id: string): Promise<TrainData> {
		const result = await this.trainDataService.delete(id);
		this.eventEmitter.emit(EVENT_NAMES.TRAIN_DATA.DELETE, {
			payload: result,
		});
		return result;
	}
}