import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";
import { articles, trainingData } from "@/mock/mocks";
import { TrainingData } from "@/models/TrainingData";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface ITrainingDataService {
	getAll(token: string): Promise<TrainingData[]>;
	findById(id: string, token: string): Promise<TrainingData | undefined>;
	delete(id: string, token: string): Promise<TrainingData | undefined>;
	create(data: CreateTrainingDataDto, token: string): Promise<TrainingData | undefined>;
	update(data: UpdateTrainingDataDto, token: string): Promise<TrainingData | undefined>;
}

class TrainingDataService implements ITrainingDataService {
	private readonly gateway = gateway;
	async update(data: UpdateTrainingDataDto, token: string): Promise<TrainingData | undefined> {
		const result: TrainingData = await this.gateway.put(`/trainData/${data.id}`, data, token);
		return result;
	}
	async create(data: CreateTrainingDataDto, token: string): Promise<TrainingData | undefined> {
		const result: TrainingData = await this.gateway.post("/trainData", data, token);
		return result;
	}
	async delete(id: string, token: string): Promise<TrainingData | undefined> {
		const result: TrainingData = await this.gateway.delete(`/trainData/${id}`, undefined, token);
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