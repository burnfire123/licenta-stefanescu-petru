import { PartialType } from "@nestjs/mapped-types";
import { CreateContentFilterDto } from "./create-content-filter.dto";

export class UpdateContentFilterDto extends PartialType(
	CreateContentFilterDto,
) {
	usageCounter?: number;
}
