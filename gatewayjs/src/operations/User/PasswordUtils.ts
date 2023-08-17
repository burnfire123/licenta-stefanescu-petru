import { ConflictException } from "@nestjs/common";
import bcrypt from "bcrypt";
import crypto from "crypto";
import PasswordValidator from "password-validator";
import constants from "../../models/constants";

export default class PasswordUtils {
  passwordValidationSchema = new PasswordValidator()
    .min(constants.MIN_PASSWORD_LENGTH)
    .digits()
    .letters();
  generateToken() {
    return crypto.randomBytes(128).toString("hex");
  }
  generatePasswordHash(password: string) {
    return bcrypt.hashSync(password, 10);
  }
  validatePasswordString(password: string) {
    if (!this.passwordValidationSchema.validate(password)) {
      throw new ConflictException({
        error: "PASSWORD_ERROR",
      });
    }
  }
}
