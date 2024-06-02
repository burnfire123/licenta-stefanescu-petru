import Joi from "joi";
import { idJoiSchema } from "./idJoiSchema";

export const joiSchema = Joi.object({
	id: Joi.string().uuid().required(),
	title: Joi.string().required(),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: idJoiSchema.required(),
});
export type UpdatePublicationDto = {
	id: string;
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
	crawlerId: string;
}