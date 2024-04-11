import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { User } from "../users/entities/user.entity";
import { Learner, LearnerSchema } from "./entities/learner.entity";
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
		MongooseModule.forFeatureAsync([
			{
				name: Learner.name,
				useFactory: () => {
					const schema = LearnerSchema;
					schema.post("save", async function () {
						await this.$model(User.name).updateOne(
							{
								_id: this.user,
							},
							{
								$addToSet: {
									learners: this,
								},
							},
						);
					});
					schema.pre("findOne", async function () {
						this.populate(["user"]);
					});
					schema.pre("find", async function () {
						this.populate([
							{
								path: "user",
								select: ["firstName", "lastName", "username", "_id"],
							},
						]);
					});
					schema.pre(
						"deleteOne",
						{ document: true, query: false },
						async function () {
							await this.$model(User.name).updateOne(
								{
									_id: this.user,
								},
								{
									$pull: {
										learners: this.id,
									},
								},
							);
						},
					);
					return schema;
				},
			},
		]),
	],
})
export class LearnersModule { }
