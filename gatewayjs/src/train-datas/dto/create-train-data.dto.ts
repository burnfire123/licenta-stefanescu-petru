import { ApiProperty } from "@nestjs/swagger";

export class CreateTrainDataDto {
	@ApiProperty()
	articleId: string;
	@ApiProperty()
	paragraph: string;
	@ApiProperty()
	labels: { [key: string]: number };
}
