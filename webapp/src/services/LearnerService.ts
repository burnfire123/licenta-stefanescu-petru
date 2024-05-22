import { CreateLearnerDto } from "@/dtos/CreateLearnerDto";
import { UpdateLearnerDto } from "@/dtos/UpdateLearnerDto";
import { learners, users } from "@/mock/mocks";
import { Learner } from "@/models/Learner";
import { faker } from "@faker-js/faker";

interface ILearnerService {
	getAll(): Promise<Learner[]>;
	findById(id: string): Promise<Learner | undefined>;
	delete(id: string): Promise<Learner | undefined>;
	create(data: CreateLearnerDto): Promise<Learner | undefined>;
	update(data: UpdateLearnerDto): Promise<Learner | undefined>;
}

class LearnerService implements ILearnerService {
	private readonly mocks: Learner[] = learners;
	async update(data: UpdateLearnerDto): Promise<Learner | undefined> {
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
	async create(data: CreateLearnerDto): Promise<Learner | undefined> {
		const learner: Learner = {
			...data,
			id: faker.string.uuid(),
			active: data.active ?? true,
			status: data.status ?? 'offline',
			configs: data.configs ?? {},
			user: faker.helpers.arrayElement(users),
		};
		this.mocks.push(learner);
		return learner;
	}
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