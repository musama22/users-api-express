import joi from "joi";

export const userSchema = joi.object({
  name: joi.string().min(3).required(),
  email: joi.string().email().required(),
  age: joi.number().integer().min(10).max(100).required(),
});
