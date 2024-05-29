import { CreateLearnerDto } from "@/dtos/CreateLearnerDto";
import { UpdateLearnerDto } from "@/dtos/UpdateLearnerDto";
import { learners, users } from "@/mock/mocks";
import { Learner } from "@/models/Learner";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface ILearnerService {
	getAll(token: string): Promise<Learner[]>;
	findById(id: string, token: string): Promise<Learner | undefined>;
	delete(id: string): Promise<Learner | undefined>;
	create(data: CreateLearnerDto, token: string): Promise<Learner | undefined>;
	update(data: UpdateLearnerDto): Promise<Learner | undefined>;
}

class LearnerService implements ILearnerService {
	private readonly gateway = gateway;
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
	async create(data: CreateLearnerDto, token: string): Promise<Learner | undefined> {
		const result: Learner = await this.gateway.post("/learner", data, token);
		return result;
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
	async findById(id: string, token: string): Promise<Learner | undefined> {
		const result: Learner = await this.gateway.get(`/learner/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<Learner[]> {
		const result: Learner[] = await this.gateway.get("/learner", undefined, token);
		return result;
	}

}

export default new LearnerService();