import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { WithId } from "../../generics/types/with-id.type";
import { UserStatus } from "../../users/entities/user-status.entity";
import { Operation } from "../../generics/operations/operation";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";

type TInput = WithId<WithCurrentUser<UpdateCrawlerDto>>;
type TOutput = Crawler;

export class UpdateCrawlerOperation extends Operation<TInput, TOutput> {
	private readonly findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	constructor(private crawlerRepository: ICrawlerRepository, crawlerJoiSchema: Joi.ObjectSchema) {
		super();
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(crawlerJoiSchema);
	}
	async execute(data: TInput): Promise<Crawler> {
		await Promise.all([this.validateIdOperation.execute(data.id), this.validateInputOperation.execute(data)]);
		await this.findCrawlerByIdOperation.execute(data.id);
		const user = data.currentUser;
		if (user?.status !== UserStatus.active) {
			throw new ConflictException({
				error: "User is disabled.",
				userId: user?.id,
			});
		}
		return this.crawlerRepository.update(data.id, data);
	}

}