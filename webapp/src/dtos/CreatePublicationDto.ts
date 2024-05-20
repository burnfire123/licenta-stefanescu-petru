import Joi from "joi";

export const joiSchema = Joi.object({
	title: Joi.string().required(),
	description: Joi.string().optional().allow(''),
	url: Joi.string().uri().required(),
	imageUrl: Joi.string().uri().optional().allow(''),
	crawlerId: Joi.string().uuid(),
});
export type CreatePublicationDto = {
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
	crawlerId: string;
}