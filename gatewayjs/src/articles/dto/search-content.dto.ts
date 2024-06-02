import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";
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