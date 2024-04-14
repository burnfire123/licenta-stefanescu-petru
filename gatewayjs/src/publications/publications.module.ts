import { Module } from "@nestjs/common";
import { CrawlersModule } from "../crawlers/crawlers.module";
import { DatabaseModule } from "../database/database.module";
import { PublicationsController } from "./controllers/publications.controller";
import { PublicationRepository } from "./repositories/publication.repository";
import { PublicationService } from "./services/publications.service";

@Module({
	controllers: [PublicationsController],
	providers: [PublicationService, PublicationRepository],
	imports: [
		CrawlersModule,
		DatabaseModule,
	],
	exports: [
		PublicationRepository,
	]
})
export class PublicationsModule { }
