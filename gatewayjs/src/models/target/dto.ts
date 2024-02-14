import Joi from "joi";
import { TargetRelation } from "./targetrelation";

export class TargetDTO {
	name: string;
	type: string;
	data?: object;
	aliases?: string[];
	relations?: TargetRelation[];
}

export const targetJoiSchema = Joi.object({
	name: Joi.string().min(1).required(),
	type: Joi.string().min(1).required(),
	data: Joi.any().optional(),
	aliases: Joi.array().items(Joi.string()).min(1).optional(),
	relations: Joi.array().items(Joi.object({
		otherId: Joi.string().hex().length(24).required(),
		active: Joi.bool().required(),
		kind: Joi.string().valid(["parent", "child"]).required(),
		data: Joi.any().optional(),
	}))
});
