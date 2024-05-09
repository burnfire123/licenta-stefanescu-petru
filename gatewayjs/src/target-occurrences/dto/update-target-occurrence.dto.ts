import { PartialType } from "@nestjs/mapped-types";
import { CreateTargetOccurrenceDto } from "./create-target-occurrence.dto";

export class UpdateTargetOccurrenceDto extends PartialType(
	CreateTargetOccurrenceDto,
) {}
