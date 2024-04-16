import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { EventEmittersModule } from "../event-emitters/event-emitters.module";
import { TargetsController } from "./controllers/targets.controller";
import { TargetRepository } from "./repositories/target.repository";
import { EventEmittingTargetService } from "./services/event-emitting.target.service";
import { TargetService } from "./services/targets.service";

@Module({
	controllers: [TargetsController],
	providers: [TargetService, TargetRepository, EventEmittingTargetService],
	imports: [
		DatabaseModule,
		EventEmittersModule
	],
})
export class TargetsModule { }
