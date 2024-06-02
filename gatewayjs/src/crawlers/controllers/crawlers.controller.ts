import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerService } from "../services/crawler.service.interface";
import { CrawlersService } from "../services/crawlers.service";
import { ICrawlerController } from "./crawler.controller.interface";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { crawlerSwaggerSchema } from "../schemas/swagger/crawler.swagger.schema";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";

@Controller("crawler")
@BasicSwaggerController()
export class CrawlersController
	extends CRUDController<Crawler, WithCurrentUser<CreateCrawlerDto>, WithCurrentUser<UpdateCrawlerDto>>
	implements ICrawlerController {
	service: ICrawlerService;
	constructor(
		@Inject(CrawlersService)
		crawlersService: ICrawlerService
	) {
		super(crawlersService);
	}
	@Patch(":id/activate")
	activateCrawler(@Param("id") id: string): Promise<Crawler> {
		return this.service.activateCrawler(id);
	}
	@Patch(":id/deactivate")
	deactivateCrawler(@Param("id") id: string): Promise<Crawler> {
		return this.service.deactivateCrawler(id);
	}
	@Post()
	@ApiOkResponse({
		schema: crawlerSwaggerSchema
	})
	create(@Body() data: CreateCrawlerDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: crawlerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Crawler not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: crawlerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Crawler not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: crawlerSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: crawlerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Crawler not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateCrawlerDto) {
		return super.update(id, data);
	}
}
