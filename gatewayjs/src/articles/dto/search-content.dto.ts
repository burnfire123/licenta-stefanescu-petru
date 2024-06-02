import { ApiProperty } from "@nestjs/swagger";

export class SearchContentDto {
	@ApiProperty({
		required: false
	})
	publicationId?: string;
	@ApiProperty({
		required: false
	})
	targetId?: string;
	@ApiProperty({
		required: false
	})
	searchCriteria?: string;
	@ApiProperty({
		required: false
	})
	minimumNumberOfTrainingData?: number;
}
