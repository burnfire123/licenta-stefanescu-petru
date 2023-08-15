import { Controller, Inject, Param, Patch } from "@nestjs/common";
import { ObjectId } from "mongodb";
import { Crawler } from "src/models/Crawler";
import { BaseController } from "src/presentation/base/base.controller";
import { ICrawlerService } from "./crawler.interface";
import { CrawlerService } from "./crawler.service";

@Controller("crawler")
export class CrawlerController
  extends BaseController<Crawler>
  implements ICrawlerService
{
  service: ICrawlerService;
  constructor(@Inject(CrawlerService) service: ICrawlerService) {
    super(service);
  }
  @Patch(":id/activate")
  activateCrawler(@Param("id") id: ObjectId): Promise<Crawler> {
    return this.service.activateCrawler(id);
  }
  @Patch(":id/deactivate")
  deactivateCrawler(@Param("id") id: ObjectId): Promise<Crawler> {
    return this.service.deactivateCrawler(id);
  }
}
