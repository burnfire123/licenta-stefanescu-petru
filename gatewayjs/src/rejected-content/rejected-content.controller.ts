import { Controller, Delete, Get, Inject, Param, Post } from "@nestjs/common";
import { RejectedContent } from "../models/ContentFilter";
import { IRejectedContentService } from "./rejected-content.interface";
import { RejectedContentService } from "./rejected-content.service";

@Controller("rejectedContent")
export class RejectedContentController implements IRejectedContentService {
  @Post(":id/revert")
  revertRejectedContent(@Param("id") id: string): Promise<RejectedContent> {
    return this.service.revertRejectedContent(id);
  }
  constructor(
    @Inject(RejectedContentService) private service: IRejectedContentService,
  ) {}
  create(): Promise<RejectedContent> {
    throw new Error("Method not implemented.");
  }
  update(): Promise<RejectedContent> {
    throw new Error("Method not implemented.");
  }
  @Get()
  getAll(): Promise<RejectedContent[]> {
    return this.service.getAll();
  }
  @Get(":id")
  findById(id: string): Promise<RejectedContent> {
    return this.service.findById(id);
  }
  @Delete(":id")
  delete(id: string): Promise<RejectedContent> {
    return this.service.delete(id);
  }
}
