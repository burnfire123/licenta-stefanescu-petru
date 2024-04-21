import { Inject, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { Prisma } from "@prisma/client";
import { EVENT_NAMES } from "../../events/event-names";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { ITargetService } from "./target.service.interface";
import { TargetService } from "./targets.service";

@Injectable()
export class EventEmittingTargetService
	implements ITargetService {
	constructor(
		@Inject(TargetService) private readonly service: ITargetService,
		@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2,
	) {
	}
	async create(data: CreateTargetDto): Promise<{ id: string; name: string; type: string; data: Prisma.JsonValue; aliases: string[]; }> {
		const result = await this.service.create(data);
		this.eventEmitter.emit(EVENT_NAMES.TARGET.CREATE, {
			payload: result,
		});
		return result;
	}
	async update(id: string, data: UpdateTargetDto): Promise<{ id: string; name: string; type: string; data: Prisma.JsonValue; aliases: string[]; }> {
		const result = await this.service.update(id, data);
		this.eventEmitter.emit(EVENT_NAMES.TARGET.UPDATE, {
			payload: result,
		});
		return result;
	}
	getAll(): Promise<{ id: string; name: string; type: string; data: Prisma.JsonValue; aliases: string[]; }[]> {
		return this.service.getAll();
	}
	findById(id: string): Promise<{ id: string; name: string; type: string; data: Prisma.JsonValue; aliases: string[]; }> {
		return this.service.findById(id);
	}
	async delete(id: string): Promise<{ id: string; name: string; type: string; data: Prisma.JsonValue; aliases: string[]; }> {
		const result = await this.service.delete(id);
		this.eventEmitter.emit(EVENT_NAMES.TARGET.DELETE, {
			payload: result,
		});
		return result;
	}
}
