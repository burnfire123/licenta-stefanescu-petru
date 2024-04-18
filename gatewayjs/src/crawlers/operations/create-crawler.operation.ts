import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { UserStatus } from "../../users/entities/user-status.entity";
import { Operation } from "../../generics/operations/operation";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "src/src/generics/operations/crud/find-by-id.operation";
import { User } from "src/src/users/entities/user.entity";

type TInput = WithCurrentUser<CreateCrawlerDto>;
type TOutput = Crawler;

export class CreateCrawlerOperation extends Operation<TInput, TOutput> {
	constructor(private crawlerRepository: ICrawlerRepository, crawlerJoiSchema: Joi.ObjectSchema) {
		super();
		this.validateInputOperation = new ValidateInputOperation(crawlerJoiSchema);
	}
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: TInput): Promise<Crawler> {
		await this.validateInputOperation.execute(data);
		const user = data.currentUser;
		if (user?.status !== UserStatus.active) {
			throw new ConflictException({
				error: "User is disabled.",
				userId: user?.id,
			});
		}
		return this.crawlerRepository.create(data);
	}

}