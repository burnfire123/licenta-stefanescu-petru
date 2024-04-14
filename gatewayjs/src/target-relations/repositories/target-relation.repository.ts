import { Inject, Injectable } from "@nestjs/common";
import { $Enums, Prisma } from "@prisma/client";
import { DatabaseService } from "src/src/database/database.service";
import { CreateTargetRelationDto } from "../dto/create-target-relation.dto";
import { UpdateTargetRelationDto } from "../dto/update-target-relation.dto";
import { TargetRelation } from "../entities/target-relation.entity";
import { ITargetRelationRepository } from "./target-relation.repository.interface";

@Injectable()
export class TargetRelationRepository implements ITargetRelationRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {

	}
	getTargetRelationsByTargetId(targetId: string): Promise<TargetRelation[]> {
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
	create(data: CreateTargetRelationDto): Promise<TargetRelation> {
		return this.databaseService.targetRelation.create({
			data
		});
	}
	update(id: string, data: UpdateTargetRelationDto): Promise<TargetRelation> {
		return this.databaseService.targetRelation.update({
			where: {
				id
			},
			data,
		});
	}
	findById(id: string): Promise<TargetRelation> {
		return this.databaseService.targetRelation.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<TargetRelation[]> {
		return this.databaseService.targetRelation.findMany();
	}
	delete(id: string): Promise<TargetRelation> {
		return this.databaseService.targetRelation.delete({
			where: {
				id
			}
		});
	}

}