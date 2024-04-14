import Joi from "joi";

export const idJoiSchema = Joi.string().guid();
