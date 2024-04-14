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
		await Promise.all([
			this.article.deleteMany(),
			this.contentFilter.deleteMany(),
			this.crawler.deleteMany(),
			this.learner.deleteMany(),
			this.permission.deleteMany(),
			this.publication.deleteMany(),
			this.rejectedContent.deleteMany(),
			this.rolePermission.deleteMany(),
			this.role.deleteMany(),
			this.targetOccurrence.deleteMany(),
			this.target.deleteMany(),
			this.trainData.deleteMany(),
			this.userRole.deleteMany(),
			this.userPassword.deleteMany(),
			this.user.deleteMany()
		])
	}

}
