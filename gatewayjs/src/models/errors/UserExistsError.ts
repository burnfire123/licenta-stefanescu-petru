import ConflictError from "./ConflictError";

export default class UserExistsError extends ConflictError {
  constructor(additionalData?: object) {
    super("User already exists", {
      ...additionalData,
      type: "USERNAME_EXISTS",
    });
  }
}
