import { CreateTrainingDataDto } from "@/dtos/CreateTrainingDataDto";
import { UpdateTrainingDataDto } from "@/dtos/UpdateTrainingDataDto";
import { articles, trainingData } from "@/mock/mocks";
import { TrainingData } from "@/models/TrainingData";
import { faker } from "@faker-js/faker";

interface ITrainingDataService {
	getAll(): Promise<TrainingData[]>;
	findById(id: string): Promise<TrainingData | undefined>;
	delete(id: string): Promise<TrainingData | undefined>;
	create(data: CreateTrainingDataDto): Promise<TrainingData | undefined>;
	update(data: UpdateTrainingDataDto): Promise<TrainingData | undefined>;
}

class TrainingDataService implements ITrainingDataService {
	private readonly mocks: TrainingData[] = trainingData;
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
	async create(data: CreateTrainingDataDto): Promise<TrainingData | undefined> {
		const sourceArticle = faker.helpers.arrayElement(articles);
		const trainingData: TrainingData = {
			...data,
			id: faker.string.uuid(),
			sourceArticle,
		};
		this.mocks.push(trainingData);
		return trainingData;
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
	async findById(id: string): Promise<TrainingData | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<TrainingData[]> {
		return this.mocks;
	}

}

export default new TrainingDataService();