import { Module } from "@nestjs/common";
import { LearnerService } from "./services/learner.service";
import { LearnerController } from "./controllers/learners.controller";
import { LearnerRepository } from "./repositories/learner.repository";
import { UsersModule } from "../users/users.module";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { EventsModule } from "../events/events.module";
import { EventfulLearnerService } from "./services/eventful.learner.service";
import { DatabaseModule } from "../database/database.module";
import { LearnerGateway } from "./gateways/learner.gateway";
import { TargetsModule } from "../targets/targets.module";
import { TrainDatasModule } from "../train-datas/train-datas.module";
import { ArticlesModule } from "../articles/articles.module";

@Module({
	controllers: [LearnerController],
	providers: [LearnerService, LearnerRepository, EventfulLearnerService, LearnerGateway],
	exports: [LearnerRepository],
	imports: [
		UsersModule,
		UserRolesModule,
		EventsModule,
		DatabaseModule,
		TargetsModule,
		TrainDatasModule,
		ArticlesModule,
	],
})
export class LearnersModule { }
