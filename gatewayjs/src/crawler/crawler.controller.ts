import { Controller, Inject, Param, Patch } from "@nestjs/common";
import { CrawlerDocument } from "../models/crawler";
import { CrawlerDTO } from "../models/crawler/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { ICrawlerService } from "./crawler.interface";
import { CrawlerService } from "./crawler.service";

export interface ICrawlerController extends IBaseController<CrawlerDocument, CrawlerDTO> {
  activateCrawler(id: string): Promise<CrawlerDocument>;
  deactivateCrawler(id: string): Promise<CrawlerDocument>;
}

@Controller("crawler")
export class CrawlerController
  extends BaseController<CrawlerDocument, CrawlerDTO>
  implements ICrawlerService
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
