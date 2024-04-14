import { Module } from "@nestjs/common";
import { ContentFilter } from "../content-filters/entities/content-filter.entity";
import { Article } from "../articles/entities/article.entity";
import { RejectedContentsController } from "./controllers/rejected-contents.controller";
import { RejectedContentService } from "./services/rejected-contents.service";

@Module({
	controllers: [RejectedContentsController],
	providers: [RejectedContentService],
	imports: [
	],
})
export class RejectedContentsModule { }
