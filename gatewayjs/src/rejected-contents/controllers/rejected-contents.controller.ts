import { Controller, Delete, Get, Inject, Param, Post } from "@nestjs/common";
import { RejectedContent } from "../entities/rejected-content.entity";
import { IRejectedContentService } from "../services/rejected-content.service.interface";
import { RejectedContentService } from "../services/rejected-contents.service";
import { IRejectedContentController } from "./rejected-content.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { rejectedContentSwaggerSchema } from "../schemas/swagger/rejected-content.swagger.schema";

@Controller("rejectedContent")
@BasicSwaggerController()
export class RejectedContentsController implements IRejectedContentController {
	constructor(
		@Inject(RejectedContentService) private readonly rejectedContentsService: IRejectedContentService,
	) { }
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: rejectedContentSwaggerSchema,
		}
	})
	getAll(): Promise<RejectedContent[]> {
		return this.rejectedContentsService.getAll();
	}
	@Get(":id")
	@ApiNotFoundResponse({
		description: "Rejected content not found",
	})
	@ApiOkResponse({
		schema: rejectedContentSwaggerSchema,
	})
	findById(@Param("id") id: string): Promise<RejectedContent> {
		return this.rejectedContentsService.findById(id);
	}
	@Delete(":id")
	@ApiNotFoundResponse({
		description: "Rejected content not found",
	})
	@ApiOkResponse({
		schema: rejectedContentSwaggerSchema,
	})
	delete(@Param("id") id: string): Promise<RejectedContent> {
		return this.rejectedContentsService.delete(id);
	}
	@Post(":id/revert")
	@ApiNotFoundResponse({
		description: "Rejected content not found",
	})
	@ApiOkResponse({
		schema: rejectedContentSwaggerSchema,
	})
	revertRejectedContent(
		@Param("id") id: string,
	): Promise<RejectedContent> {
		return this.rejectedContentsService.revertRejectedContent(id);
	}
}
