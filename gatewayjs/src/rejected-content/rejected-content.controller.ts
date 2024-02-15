import { Controller, Delete, Get, Inject, Param, Post } from "@nestjs/common";
import { RejectedContent, RejectedContentDocument } from "../models/rejectedcontent";
import { IRejectedContentService } from "./rejected-content.interface";
import { RejectedContentService } from "./rejected-content.service";

export interface IRejectedContentController {
  getAll(): Promise<RejectedContent[]>;
  findById(id: string): Promise<RejectedContentDocument>;
  delete(id: string): Promise<RejectedContentDocument>;
  revertRejectedContent(id: string): Promise<RejectedContentDocument>
}

@Controller("rejectedContent")
export class RejectedContentController implements IRejectedContentController {
  @Post(":id/revert")
  revertRejectedContent(@Param("id") id: string): Promise<RejectedContentDocument> {
    return this.service.revertRejectedContent(id);
  }
  constructor(
    @Inject(RejectedContentService) private service: IRejectedContentService,
  ) {}
  @Get()
  getAll(): Promise<RejectedContent[]> {
    return this.service.getAll();
  }
  @Get(":id")
  findById(@Param("id") id: string): Promise<RejectedContentDocument> {
    return this.service.findById(id);
  }
  @Delete(":id")
  delete(@Param("id") id: string): Promise<RejectedContentDocument> {
    return this.service.delete(id);
  }
}
