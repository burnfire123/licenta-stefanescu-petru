import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';
import { IDatabaseService } from './database.service.interface';

@Injectable()
export class DatabaseService extends PrismaClient implements IDatabaseService, OnModuleInit, OnModuleDestroy {
	constructor(@Inject(ConfigService) configService: ConfigService) {
		super({
			datasourceUrl: configService.getOrThrow("DB_URL"),
		});
	}
	onModuleDestroy() {
		return this.$disconnect();
	}
	onModuleInit() {
		return this.$connect();
	}
	async clearDatabase(): Promise<void> {
		for await (const promise of [
			this.rolePermission.deleteMany(),
			this.userRole.deleteMany(),
			this.targetOccurrence.deleteMany(),
			this.rejectedContent.deleteMany(),
			this.article.deleteMany(),
			this.contentFilter.deleteMany(),
			this.crawler.deleteMany(),
			this.learner.deleteMany(),
			this.permission.deleteMany(),
			this.publication.deleteMany(),
			this.role.deleteMany(),
			this.target.deleteMany(),
			this.trainData.deleteMany(),
			this.userPassword.deleteMany(),
			this.user.deleteMany()
		]);
	}

}
