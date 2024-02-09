import { IsMongoId, IsNotEmpty, IsNotEmptyObject, IsObject, IsString } from "class-validator";

export class TrainDataDTO {
	@IsString()
	@IsMongoId()
	articleId: string;
	@IsString()
	@IsNotEmpty()
	paragraph: string;
	@IsObject()
	@IsNotEmptyObject()
	labels: { [key: string]: number }
}