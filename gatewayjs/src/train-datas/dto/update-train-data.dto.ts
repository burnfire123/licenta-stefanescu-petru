import { PartialType } from "@nestjs/mapped-types";
import { CreateTrainDataDto } from "./create-train-data.dto";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateTrainDataDto extends PartialType(CreateTrainDataDto) {
	@ApiProperty()
	articleId?: string;
	@ApiProperty()
	labels?: { [key: string]: number; };
	@ApiProperty()
	paragraph?: string;
}
