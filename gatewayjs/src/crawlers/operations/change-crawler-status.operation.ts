import { Operation } from "../../generics/operations/operation";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { NotFoundException } from "@nestjs/common";
import { Crawler } from "../entities/crawler.entity";
import { changeCrawlerStatusJoiSchema } from "../dto/change-crawler-status/change-crawler-status.joischema";
import { ChangeCrawlerStatusDto } from "../dto/change-crawler-status/change-crawler-status.dto";

type TInput = ChangeCrawlerStatusDto;

type IOutput = Crawler;

export default class ChangeCrawlerStatusOperation extends Operation<
	TInput,
	IOutput
> {
	constructor(private readonly crawlerRepository: ICrawlerRepository) {
		super();
	}
	async execute(data: ChangeCrawlerStatusDto): Promise<IOutput> {
		await changeCrawlerStatusJoiSchema.validateAsync(data, { abortEarly: false });
		const { id, status } = data;
		const result = await this.crawlerRepository.updateCrawlerStatus(id, status);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return result;
	}
}
