import Joi from "joi";

export const joiSchema = Joi.object({
	id: Joi.string().uuid().required(),
	title: Joi.string().required(),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: Joi.string().uuid(),
});
export type UpdatePublicationDto = {
	id: string;
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
	crawlerId: string;
}