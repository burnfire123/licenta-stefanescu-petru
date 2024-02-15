import { Controller, Inject, Param, Patch } from "@nestjs/common";
import { Crawler, CrawlerDocument } from "../models/crawler";
import { CrawlerDTO } from "../models/crawler/dto";
import { WithCurrentUser } from "../models/user/WithCurrentUser";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { ICrawlerService } from "./crawler.interface";
import { CrawlerService } from "./crawler.service";

export interface ICrawlerController extends IBaseController<Crawler, CrawlerDocument, WithCurrentUser<CrawlerDTO>> {
  activateCrawler(id: string): Promise<CrawlerDocument>;
  deactivateCrawler(id: string): Promise<CrawlerDocument>;
}

@Controller("crawler")
export class CrawlerController
  extends BaseController<Crawler, CrawlerDocument, WithCurrentUser<CrawlerDTO>>
  implements ICrawlerController
{
  service: ICrawlerService;
  constructor(@Inject(CrawlerService) service: ICrawlerService) {
    super(service);
  }
  @Patch(":id/activate")
  activateCrawler(@Param("id") id: string): Promise<CrawlerDocument> {
    return this.service.activateCrawler(id);
  }
  @Patch(":id/deactivate")
  deactivateCrawler(@Param("id") id: string): Promise<CrawlerDocument> {
    return this.service.deactivateCrawler(id);
  }
}
