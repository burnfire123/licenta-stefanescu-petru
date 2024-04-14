import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { ArticlesController } from "./controllers/articles.controller";
import { ArticlesRepository } from "./repositories/article.repository";
import { ArticlesService } from "./services/articles.service";

@Module({
	controllers: [ArticlesController],
	providers: [ArticlesService, ArticlesRepository],
	imports: [
		DatabaseModule,
	],
})
export class ArticlesModule { }
