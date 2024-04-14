import { Module } from "@nestjs/common";
import { TargetsController } from "./controllers/targets.controller";
import { TargetService } from "./services/targets.service";

@Module({
	controllers: [TargetsController],
	providers: [TargetService],
	imports: [
	],
})
export class TargetsModule { }
