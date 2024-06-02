import { ApiProperty } from "@nestjs/swagger";

export class ChangeCrawlerStatusDto {
	@ApiProperty()
	id: string;
	@ApiProperty()
	status: boolean;
}