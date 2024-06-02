import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	publicationId: idJoiSchema.optional().allow(''),
	targetId: idJoiSchema.optional().allow(''),
	searchCriteria: Joi.string().optional().allow(''),
	minimumNumberOfTrainingData: Joi.number().optional().allow(''),
});

export type SearchContentDto = {
	publicationId?: string;
	targetId?: string;
	searchCriteria?: string;
	minimumNumberOfTrainingData?: number;
};