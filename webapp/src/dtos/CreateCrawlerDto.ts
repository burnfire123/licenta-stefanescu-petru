import Joi from "joi";

export const joiSchema = Joi.object({
	currentUser: Joi.any().required(),
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.array().items(
		Joi.object({
			name: Joi.string().required().min(1),
			value: Joi.any().required(),
		}),
	),
});
export type CreateCrawlerDto = {
	type: string;
	active?: boolean;
	configs?: object;
}