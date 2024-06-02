import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joi/id.joi.schema";
import { currentUserSchema } from "../../generics/schemas/joi/currentUser.joi.schema";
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

export const searchContentJoiSchema = Joi.object({
	publicationId: idJoiSchema.optional().allow(''),
	targetId: idJoiSchema.optional().allow(''),
	searchCriteria: Joi.string().optional().allow(''),
	minimumNumberOfTrainingData: Joi.number().optional().allow(''),
	currentUser: currentUserSchema,
});