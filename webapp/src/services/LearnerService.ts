import { learners } from "@/mock/mocks";
import { Learner } from "@/models/Learner";

interface ILearnerService {
	getAll(): Promise<Learner[]>;
	findById(id: string): Promise<Learner | undefined>;
	delete(id: string): Promise<Learner | undefined>;
}

class LearnerService implements ILearnerService {
	private readonly mocks: Learner[] = learners;
	async delete(id: string): Promise<Learner | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	async findById(id: string): Promise<Learner | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Learner[]> {
		return this.mocks;
	}

}

export default new LearnerService();