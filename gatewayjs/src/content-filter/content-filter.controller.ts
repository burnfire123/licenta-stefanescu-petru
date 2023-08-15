import { Body, Controller, Inject, Post } from "@nestjs/common";
import { ObjectId } from "mongodb";
import { ContentFilterRule } from "src/models/ContentFilter";
import { BaseController } from "src/presentation/base/base.controller";
import { IContentFilterService } from "./content-filter.interface";
import { ContentFilterService } from "./content-filter.service";

@Controller("contentFilterRules")
export class ContentFilterController
  extends BaseController<ContentFilterRule>
  implements IContentFilterService
{
  service: IContentFilterService;
  @Post("/apply.filter")
  applyFilter(
    @Body() { type, ruleId }: { type: string; ruleId: ObjectId },
  ): Promise<any> {
    return this.service.applyFilter({ type, ruleId });
  }
  @Post("/apply.filters")
  applyFilters(): Promise<any> {
    return this.service.applyFilters();
  }
  constructor(@Inject(ContentFilterService) service: IContentFilterService) {
    super(service);
  }
}
