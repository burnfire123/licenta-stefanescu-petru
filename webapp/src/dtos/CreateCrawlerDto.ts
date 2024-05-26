import Joi from "joi";

export const joiSchema = Joi.object({
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.object().pattern(
		Joi.string().required(),
		Joi.any().required(),
	),
});

export type CreateCrawlerDto = {
	type: string;
	active?: boolean;
	configs?: object;
}