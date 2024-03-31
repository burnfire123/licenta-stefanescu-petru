import { Module } from "@nestjs/common";
import { RejectedContentsService } from "./rejected-contents.service";
import { RejectedContentsController } from "./rejected-contents.controller";

@Module({
  controllers: [RejectedContentsController],
  providers: [RejectedContentsService],
})
export class RejectedContentsModule {}
