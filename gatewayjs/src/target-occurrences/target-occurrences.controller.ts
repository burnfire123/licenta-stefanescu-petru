import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
} from "@nestjs/common";
import { TargetOccurrencesService } from "./target-occurrences.service";
import { CreateTargetOccurrenceDto } from "./dto/create-target-occurrence.dto";
import { UpdateTargetOccurrenceDto } from "./dto/update-target-occurrence.dto";
import { BasicSwaggerController } from "../generics/controllers/basic-swagger-controller-decorators";

@Controller("target-occurrences")
@BasicSwaggerController()
export class TargetOccurrencesController {
	constructor(
		private readonly targetOccurrencesService: TargetOccurrencesService,
	) { }

	@Post()
	create(@Body() createTargetOccurrenceDto: CreateTargetOccurrenceDto) {
		return this.targetOccurrencesService.create(createTargetOccurrenceDto);
	}

	@Get()
	findAll() {
		return this.targetOccurrencesService.findAll();
	}

	@Get(":id")
	findOne(@Param("id") id: string) {
		return this.targetOccurrencesService.findOne(+id);
	}

	@Patch(":id")
	update(
		@Param("id") id: string,
		@Body() updateTargetOccurrenceDto: UpdateTargetOccurrenceDto,
	) {
		return this.targetOccurrencesService.update(+id, updateTargetOccurrenceDto);
	}

	@Delete(":id")
	remove(@Param("id") id: string) {
		return this.targetOccurrencesService.remove(+id);
	}
}
