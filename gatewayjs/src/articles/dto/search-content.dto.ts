import Joi from "joi";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
import { currentUserSchema } from "../../generics/schemas/joischemas/currentUser.joischema";

export class SearchContentDto {
	publicationId?: string;
	targetId?: string;
	searchCriteria?: string;
	minimumNumberOfTrainingData?: number;
}

export const searchContentJoiSchema = Joi.object({
	publicationId: idJoiSchema.optional().allow(''),
	targetId: idJoiSchema.optional().allow(''),
	searchCriteria: Joi.string().optional().allow(''),
	minimumNumberOfTrainingData: Joi.number().optional().allow(''),
	currentUser: currentUserSchema,
});