import { Module } from "@nestjs/common";
import { CrawlersService } from "./services/crawlers.service";
import { CrawlersController } from "./controllers/crawlers.controller";
import { UsersModule } from "../users/users.module";
import { CrawlerRepository } from "./repositories/crawler.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [CrawlersController],
	providers: [CrawlersService, CrawlerRepository],
	exports: [CrawlerRepository],
	imports: [
		UsersModule,
		DatabaseModule,
	],
})
export class CrawlersModule { }
