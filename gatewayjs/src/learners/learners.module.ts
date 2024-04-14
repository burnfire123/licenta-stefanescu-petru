import { Module } from "@nestjs/common";
import { LearnerService } from "./services/learner.service";
import { LearnerController } from "./controllers/learners.controller";
import { LearnerRepository } from "./repositories/learner.repository";
import { UsersModule } from "../users/users.module";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { EventEmittersModule } from "../event-emitters/event-emitters.module";
import { EventEmittingLearnerService } from "./services/event-emitting.learner.service";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [LearnerController],
	providers: [LearnerService, LearnerRepository, EventEmittingLearnerService],
	exports: [LearnerRepository],
	imports: [
		UsersModule,
		UserRolesModule,
		EventEmittersModule,
		DatabaseModule,
	],
})
export class LearnersModule { }
