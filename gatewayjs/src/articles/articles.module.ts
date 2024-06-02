import { forwardRef, Module } from "@nestjs/common";
import { ContentFiltersModule } from "../content-filters/content-filters.module";
import { CrawlersModule } from "../crawlers/crawlers.module";
import { DatabaseModule } from "../database/database.module";
import { EventsModule } from "../events/events.module";
import { PublicationsModule } from "../publications/publications.module";
import { RejectedContentsModule } from "../rejected-contents/rejected-contents.module";
import { ArticlesController } from "./controllers/articles.controller";
import { ArticlesRepository } from "./repositories/article.repository";
import { ArticlesService } from "./services/articles.service";
import { EventfulArticleService } from "./services/eventful.article.service";
import { TargetsModule } from "../targets/targets.module";

@Module({
	controllers: [ArticlesController],
	providers: [ArticlesService, ArticlesRepository, EventfulArticleService],
	imports: [
		forwardRef(() => EventsModule),
		DatabaseModule,
		PublicationsModule,
		CrawlersModule,
		forwardRef(() => RejectedContentsModule),
		forwardRef(() => ContentFiltersModule),
		forwardRef(() => TargetsModule),
	],
	exports: [
		ArticlesRepository,
		ArticlesService,
		EventfulArticleService
	]
})
export class ArticlesModule { }
