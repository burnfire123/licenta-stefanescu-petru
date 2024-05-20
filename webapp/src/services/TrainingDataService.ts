import { trainingData } from "@/mock/mocks";
import { TrainingData } from "@/models/TrainingData";

interface ITrainingDataService {
	getAll(): Promise<TrainingData[]>;
	findById(id: string): Promise<TrainingData | undefined>;
}

class TrainingDataService implements ITrainingDataService {
	private readonly mocks: TrainingData[] = trainingData;
	async findById(id: string): Promise<TrainingData | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<TrainingData[]> {
		return this.mocks;
	}

}

export default new TrainingDataService();