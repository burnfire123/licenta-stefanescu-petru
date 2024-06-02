import Joi from "joi";
import { currentUserSchema } from "../../../generics/schemas/joi/currentUser.joi.schema";
import { idJoiSchema } from "../../../generics/schemas/joi/id.joi.schema";

export const searchContentJoiSchema = Joi.object({
	publicationId: idJoiSchema.optional().allow(''),
	targetId: idJoiSchema.optional().allow(''),
	searchCriteria: Joi.string().optional().allow(''),
	minimumNumberOfTrainingData: Joi.number().optional().allow(''),
	currentUser: currentUserSchema,
});