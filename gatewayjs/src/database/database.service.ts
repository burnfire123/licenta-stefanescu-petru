import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { IDatabaseService } from './database.service.interface';

@Injectable()
export class DatabaseService extends PrismaClient implements IDatabaseService, OnModuleInit, OnModuleDestroy {
	constructor() {
		super();
	}
	onModuleDestroy() {
		return this.$disconnect();
	}
	onModuleInit() {
		return this.$connect();
	}
	async clearDatabase(): Promise<void> {
		await Promise.all([
			this.article.deleteMany(),
			this.contentFilter.deleteMany(),
			this.user.deleteMany()
		])
	}

}
