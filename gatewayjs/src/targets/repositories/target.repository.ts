import { Inject } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { TargetRelation } from "../entities/target-relation.entity";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "./interfaces/target.repository.interface";

export class TargetRepository
	implements ITargetRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {
	}
	getTargetRelations(targetId: string): Promise<TargetRelation[]> {
		return this.databaseService.targetRelation.findMany({
			where: {
				OR: [
					{
						targetAId: targetId,
					},
					{
						targetBId: targetId,
					}
				]
			}
		});
	}
	create(data: CreateTargetDto): Promise<Target> {
		return this.databaseService.target.create({
			data
		});
	}
	update(id: string, data: UpdateTargetDto): Promise<Target> {
		return this.databaseService.target.update({
			where: {
				id
			},
			data,
		});
	}
	findById(id: string): Promise<Target> {
		return this.databaseService.target.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<Target[]> {
		return this.databaseService.target.findMany();
	}
	delete(id: string): Promise<Target> {
		return this.databaseService.target.delete({
			where: {
				id
			}
		});
	}
}
