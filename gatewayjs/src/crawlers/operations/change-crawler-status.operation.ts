import { Operation } from "../../generics/operations/operation";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { NotFoundException } from "@nestjs/common";
import { Crawler } from "../entities/crawler.entity";
import { ChangeCrawlerStatusDto } from "../dto/change-crawler-status/change-crawler-status.dto";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";

type TInput = ChangeCrawlerStatusDto;

type IOutput = Crawler;

export default class ChangeCrawlerStatusOperation extends Operation<
	TInput,
	IOutput
> {
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly findByIdOperation: FindByIdOperation<Crawler>;
	constructor(private readonly crawlerRepository: ICrawlerRepository, changeCrawlerStatusJoiSchema: Joi.ObjectSchema) {
		super();
		this.validateInputOperation = new ValidateInputOperation(changeCrawlerStatusJoiSchema);
		this.findByIdOperation = new FindByIdOperation(this.crawlerRepository);
	}
	async execute(data: ChangeCrawlerStatusDto): Promise<IOutput> {
		await this.validateInputOperation.execute(data);
		const { id, status } = data;
		await this.findByIdOperation.execute(id);
		const result = await this.crawlerRepository.updateCrawlerStatus(id, status);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return result;
	}
}
