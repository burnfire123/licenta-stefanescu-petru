import { Module } from "@nestjs/common";
import { PublicationsController } from "./controllers/publications.controller";
import { PublicationService } from "./services/publications.service";

@Module({
	controllers: [PublicationsController],
	providers: [PublicationService],
	imports: [
	],
})
export class PublicationsModule { }
