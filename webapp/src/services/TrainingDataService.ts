import { trainingData } from "@/mock/mocks";
import { TrainingData } from "@/models/TrainingData";

interface ITrainingDataService {
	getAll(): Promise<TrainingData[]>;
	findById(id: string): Promise<TrainingData | undefined>;
	delete(id: string): Promise<TrainingData | undefined>;
}

class TrainingDataService implements ITrainingDataService {
	private readonly mocks: TrainingData[] = trainingData;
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