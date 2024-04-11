import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { UserStatus } from "../../users/entities/user-status.entity";
import { Operation } from "../../generics/operations/operation";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";

type TInput = WithCurrentUser<CreateCrawlerDto>;
type TOutput = Crawler;

export class CreateCrawlerOperation extends Operation<TInput, TOutput> {
	constructor(private crawlerRepository: ICrawlerRepository, private crawlerJoiSchema: Joi.ObjectSchema) {
		super();
	}
	async execute(data: TInput): Promise<Crawler> {
		await this.crawlerJoiSchema.validateAsync(data, { abortEarly: false });
		const user = data.currentUser;
		if (user.status !== UserStatus.active) {
			throw new ConflictException({
				error: "User is disabled.",
				userId: user.id,
			});
		}
		return this.crawlerRepository.create(data);
	}

}