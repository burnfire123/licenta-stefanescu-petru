import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { WithId } from "../../generics/types/with-id.type";
import { UserStatus } from "../../users/entities/user-status.entity";
import { Operation } from "../../generics/operations/operation";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";

type TInput = WithId<WithCurrentUser<UpdateCrawlerDto>>;
type TOutput = Crawler;

export class UpdateCrawlerOperation extends Operation<TInput, TOutput> {
	private readonly findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	constructor(private crawlerRepository: ICrawlerRepository, private crawlerJoiSchema: Joi.ObjectSchema) {
		super();
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
	}
	async execute(data: TInput): Promise<Crawler> {
		await Promise.all([idJoiSchema.validateAsync(data.id), this.crawlerJoiSchema.validateAsync(data, { abortEarly: false })]);
		await this.findCrawlerByIdOperation.execute(data.id);
		const user = data.currentUser;
		if (user.status !== UserStatus.active) {
			throw new ConflictException({
				error: "User is disabled.",
				userId: user.id,
			});
		}
		return this.crawlerRepository.update(data.id, data);
	}

}