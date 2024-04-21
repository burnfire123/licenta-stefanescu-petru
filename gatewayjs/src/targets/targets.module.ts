import { forwardRef, Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { EventsModule } from "../events/events.module";
import { TargetsController } from "./controllers/targets.controller";
import { TargetRepository } from "./repositories/target.repository";
import { EventEmittingTargetService } from "./services/eventful.target.service";
import { TargetService } from "./services/targets.service";

@Module({
	controllers: [TargetsController],
	providers: [TargetService, TargetRepository, EventEmittingTargetService],
	imports: [
		DatabaseModule,
		forwardRef(() => EventsModule),
	],
})
export class TargetsModule { }
