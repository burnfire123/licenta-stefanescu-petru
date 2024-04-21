import { Controller, Delete, Get, Inject, Param, Post } from "@nestjs/common";
import { RejectedContent } from "../entities/rejected-content.entity";
import { IRejectedContentService } from "../services/rejected-content.service.interface";
import { RejectedContentService } from "../services/rejected-contents.service";
import { IRejectedContentController } from "./rejected-content.controller.interface";

@Controller("rejectedContent")
export class RejectedContentsController implements IRejectedContentController {
	constructor(
		@Inject(RejectedContentService) private readonly rejectedContentsService: IRejectedContentService,
	) { }
	@Get()
	getAll(): Promise<RejectedContent[]> {
		return this.rejectedContentsService.getAll();
	}
	@Get(":id")
	findById(@Param("id") id: string): Promise<RejectedContent> {
		return this.rejectedContentsService.findById(id);
	}
	@Delete(":id")
	delete(@Param("id") id: string): Promise<RejectedContent> {
		return this.rejectedContentsService.delete(id);
	}
	@Post(":id/revert")
	revertRejectedContent(
		@Param("id") id: string,
	): Promise<RejectedContent> {
		return this.rejectedContentsService.revertRejectedContent(id);
	}
}
