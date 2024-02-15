import { Body, Controller, Inject, Post } from "@nestjs/common";
import { ContentFilterRule, ContentFilterRuleDocument } from "../models/contentfilter";
import { ContentFilterRuleDTO } from "../models/contentfilter/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IContentFilterService } from "./content-filter.interface";
import { ContentFilterService } from "./content-filter.service";

export interface IContentFilterController extends IBaseController<ContentFilterRule, ContentFilterRuleDocument, ContentFilterRuleDTO> {

}

@Controller("contentFilterRule")
export class ContentFilterController
  extends BaseController<ContentFilterRule, ContentFilterRuleDocument, ContentFilterRuleDTO>
  implements IContentFilterController
{
  service: IContentFilterService;
  @Post("/apply.filter")
  applyFilter(@Body() { ruleId }: { ruleId: string }): Promise<any> {
    return this.service.applyFilter({ ruleId });
  }
  @Post("/apply.filters")
  applyFilters(): Promise<any> {
    return this.service.applyFilters();
  }
  constructor(@Inject(ContentFilterService) service: IContentFilterService) {
    super(service);
  }
}
