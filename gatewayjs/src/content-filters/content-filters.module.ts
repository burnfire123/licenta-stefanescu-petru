import { forwardRef, Module } from "@nestjs/common";
import { ContentFiltersService } from "./services/content-filters.service";
import { DatabaseModule } from "../database/database.module";
import { ContentFiltersController } from "./controllers/content-filters.controller";
import { ContentFilterRepository } from "./repositories/content-filter.repository";
import { ArticlesModule } from "../articles/articles.module";
import { RejectedContentsModule } from "../rejected-contents/rejected-contents.module";

@Module({
	controllers: [ContentFiltersController],
	providers: [ContentFiltersService, ContentFilterRepository],
	imports: [
		DatabaseModule,
		forwardRef(() => ArticlesModule),
		forwardRef(() => RejectedContentsModule)
	],
	exports: [
		ContentFilterRepository,
	]
})
export class ContentFiltersModule { }
