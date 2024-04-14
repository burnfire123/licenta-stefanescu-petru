import { Module } from "@nestjs/common";
import { ContentFiltersService } from "./services/content-filters.service";
import { DatabaseModule } from "../database/database.module";
import { ContentFiltersController } from "./controllers/content-filters.controller";

@Module({
	controllers: [ContentFiltersController],
	providers: [ContentFiltersService],
	imports: [
		DatabaseModule,
	],
})
export class ContentFiltersModule { }
