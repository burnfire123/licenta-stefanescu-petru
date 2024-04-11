import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Publication, PublicationSchema } from "./entities/publication.entity";
import { Crawler } from "../crawlers/entities/crawler.entity";
import { PublicationsController } from "./controllers/publications.controller";
import { PublicationService } from "./services/publications.service";

@Module({
	controllers: [PublicationsController],
	providers: [PublicationService],
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Publication.name,
				useFactory: () => {
					const schema = PublicationSchema;
					schema.pre("find", async function () {
						this.populate([
							{
								path: "crawler",
							},
						]);
					});
					schema.pre("findOne", async function () {
						this.populate([
							{
								path: "crawler",
							},
							{
								path: "articles",
							},
						]);
					});
					schema.post("save", async function () {
						await this.$model(Crawler.name).updateOne(
							{
								_id: this.crawler.id,
							},
							{
								$addToSet: {
									publications: this,
								},
							},
						);
					});
					schema.pre(
						"deleteOne",
						{ document: true, query: false },
						async function () {
							await this.$model(Crawler.name).findOneAndUpdate({
								publications: {
									id: this.id,
								}
							}, {
								$pull: {
									publications: this,
								}
							});
						},
					);
					return schema;
				},
				inject: [],
			},
		]),
	],
})
export class PublicationsModule { }
