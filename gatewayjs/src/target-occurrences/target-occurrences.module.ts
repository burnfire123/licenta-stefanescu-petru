import { Module } from "@nestjs/common";
import { TargetOccurrencesService } from "./target-occurrences.service";
import { TargetOccurrencesController } from "./target-occurrences.controller";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [TargetOccurrencesController],
	providers: [TargetOccurrencesService],
	imports: [DatabaseModule],
})
export class TargetOccurrencesModule { }
