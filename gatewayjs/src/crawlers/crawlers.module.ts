import { Module } from "@nestjs/common";
import { CrawlersService } from "./services/crawlers.service";
import { CrawlersController } from "./crawlers.controller";

@Module({
  controllers: [CrawlersController],
  providers: [CrawlersService],
})
export class CrawlersModule { }
