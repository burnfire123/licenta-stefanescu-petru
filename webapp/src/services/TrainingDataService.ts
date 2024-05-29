import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";
import { articles, trainingData } from "@/mock/mocks";
import { TrainingData } from "@/models/TrainingData";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface ITrainingDataService {
	getAll(token: string): Promise<TrainingData[]>;
	findById(id: string, token: string): Promise<TrainingData | undefined>;
	delete(id: string): Promise<TrainingData | undefined>;
	create(data: CreateTrainingDataDto, token: string): Promise<TrainingData | undefined>;
	update(data: UpdateTrainingDataDto): Promise<TrainingData | undefined>;
}

class TrainingDataService implements ITrainingDataService {
	private readonly gateway = gateway;
	async update(data: UpdateTrainingDataDto): Promise<TrainingData | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === data.id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		for (let i = 0; i < this.mocks.length; i++) {
			const elem = this.mocks[i];
			if (elem.id === data.id) {
				this.mocks[i] = {
					...elem,
					...data,
				};
			}
		}
		return result;
	}
	async create(data: CreateTrainingDataDto, token: string): Promise<TrainingData | undefined> {
		const result: TrainingData = await this.gateway.post("/trainData", data, token);
		return result;
	}
	async delete(id: string): Promise<TrainingData | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	async findById(id: string, token: string): Promise<TrainingData | undefined> {
		const result: TrainingData = await this.gateway.get(`/trainData/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<TrainingData[]> {
		const result: TrainingData[] = await this.gateway.get("/trainData", undefined, token);
		return result;
	}

}

export default new TrainingDataService();