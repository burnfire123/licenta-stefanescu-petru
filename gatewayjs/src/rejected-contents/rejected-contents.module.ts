import { forwardRef, Module } from "@nestjs/common";
import { ArticlesModule } from "../articles/articles.module";
import { DatabaseModule } from "../database/database.module";
import { RejectedContentsController } from "./controllers/rejected-contents.controller";
import { RejectedContentRepository } from "./repositories/rejected-content.repository";
import { RejectedContentService } from "./services/rejected-contents.service";

@Module({
	controllers: [RejectedContentsController],
	providers: [RejectedContentService, RejectedContentRepository],
	imports: [
		DatabaseModule,
		forwardRef(() => ArticlesModule),
	],
	exports: [
		RejectedContentRepository,
	]
})
export class RejectedContentsModule { }
