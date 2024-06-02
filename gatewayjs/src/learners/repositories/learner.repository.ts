import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "./interfaces/learner.repository.interface";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { Inject } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";

export class LearnerRepository
	implements ILearnerRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {
	}
	countAll(): Promise<number> {
		return this.databaseService.learner.count();
	}
	findById(id: string): Promise<Learner> {
		return this.databaseService.learner.findFirst({
			where: {
				id
			},
			include: {
				user: true,
			}
		});
	}
	getAll(): Promise<Learner[]> {
		return this.databaseService.learner.findMany({
			include: {
				user: true,
			}
		});
	}
	delete(id: string): Promise<Learner> {
		return this.databaseService.learner.delete({
			where: {
				id
			},
			include: {
				user: true,
			}
		});
	}
	async create(data: WithCurrentUser<CreateLearnerDto>): Promise<Learner> {
		const result = await this.databaseService.learner.create({
			data: {
				active: data.active,
				configs: data.configs,
				status: data.status,
				userId: data.currentUser.id,
			},
			include: {
				user: true,
			}
		});
		return result;
	}
	async update(id: string, data: WithCurrentUser<UpdateLearnerDto>): Promise<Learner> {
		const result = await this.databaseService.learner.update({
			where: {
				id
			},
			data: {
				active: data.active,
				configs: data.configs,
				status: data.status,
				userId: data.currentUser.id,
			},
			include: {
				user: true,
			}
		});
		return result;
	}
}
