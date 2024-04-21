import { Module } from "@nestjs/common";
import { LearnerService } from "./services/learner.service";
import { LearnerController } from "./controllers/learners.controller";
import { LearnerRepository } from "./repositories/learner.repository";
import { UsersModule } from "../users/users.module";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { EventsModule } from "../events/events.module";
import { EventfulLearnerService } from "./services/eventful.learner.service";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [LearnerController],
	providers: [LearnerService, LearnerRepository, EventfulLearnerService],
	exports: [LearnerRepository],
	imports: [
		UsersModule,
		UserRolesModule,
		EventsModule,
		DatabaseModule,
	],
})
export class LearnersModule { }
