import { Module } from "@nestjs/common";
import { CrawlersService } from "./services/crawlers.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Crawler, CrawlerSchema } from "./entities/crawler.entity";
import { User } from "../users/entities/user.entity";
import { Publication } from "../publications/entities/publication.entity";
import { CrawlersController } from "./controllers/crawlers.controller";
import { UsersModule } from "../users/users.module";
import { CrawlerRepository } from "./repositories/crawler.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [CrawlersController],
	providers: [CrawlersService, CrawlerRepository],
	exports: [CrawlerRepository],
	imports: [
		UsersModule,
		DatabaseModule,
		MongooseModule.forFeatureAsync([
			{
				name: Crawler.name,
				useFactory: () => {
					const schema = CrawlerSchema;
					schema.post("save", async function () {
						return this.$model(User.name).updateOne(
							{
								_id: this.user.id,
							},
							{
								$addToSet: {
									crawlers: this,
								},
							},
						);
					});
					schema.pre("findOne", async function () {
						this.populate([
							{
								path: "user",
							},
							{
								path: "publications",
							},
						]);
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
										crawlers: this.id,
									},
								},
							);
							await this.$model(Publication.name).updateMany<Publication>(
								{
									crawler: this.id,
								},
								{
									$set: {
										crawler: null,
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
export class CrawlersModule { }
