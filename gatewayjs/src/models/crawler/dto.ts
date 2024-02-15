import Joi from "joi";
import { CrawlerConfig } from ".";

export class CrawlerDTO {
	type: string;
	active?: boolean;
	configs?: CrawlerConfig[];
}

export const crawlerJoiSchema = Joi.object({
	currentUser: Joi.any().required(),
	type: Joi.string().min(1).required(),
	active: Joi.bool().optional(),
	configs: Joi.array().items(Joi.object({
		name: Joi.string().required().min(1),
		value: Joi.any().required()
	}))
});
