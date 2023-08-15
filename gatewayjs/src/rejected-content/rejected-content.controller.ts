import { Controller, Inject, Param, Post } from "@nestjs/common";
import { ObjectId } from "mongodb";
import { RejectedContent } from "src/models/ContentFilter";
import { BaseController } from "src/presentation/base/base.controller";
import { IRejectedContentService } from "./rejected-content.interface";
import { RejectedContentService } from "./rejected-content.service";

@Controller("rejectedContent")
export class RejectedContentController
  extends BaseController<RejectedContent>
  implements IRejectedContentService
{
  service: IRejectedContentService;
  @Post(":id/revert")
  revertRejectedContent(@Param("id") id: ObjectId): Promise<RejectedContent> {
    return this.service.revertRejectedContent(id);
  }
  constructor(
    @Inject(RejectedContentService) service: IRejectedContentService,
  ) {
    super(service);
  }
}
