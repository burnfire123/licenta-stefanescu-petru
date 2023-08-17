import { Db, ObjectId } from "mongodb";
import { Operation } from "../Operation";
import FindByIdOperation from "../FindByIdOperation";
import FindUserByTokenOperation from "../User/FindUserByTokenOperation";
import FindUserRolesPermissionsOperation from "../User/FindUserRolesPermissionsOperation";
import { EntityName } from "src/models/EntityName";
import { Learner } from "src/models/Learner";
import { UserStatus } from "src/models/User";
import { ConflictException } from "@nestjs/common";

export type IAuthorizeLearnerInput = { learnerId: ObjectId; token: string };
export type IAuthorizeLearnerOutput = void;

export default class AuthorizeLearnerOperation extends Operation<
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput
> {
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName, {
      learnerId: {
        presence: true,
      },
      token: {
        presence: true,
        type: "string",
      },
    });
  }
  private findLearnerById: FindByIdOperation<Learner> = new FindByIdOperation(
    this.dbConnection,
    this.entityName,
  );
  private findUserByTokenOperation: FindUserByTokenOperation =
    new FindUserByTokenOperation(this.dbConnection);
  private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation =
    new FindUserRolesPermissionsOperation(this.dbConnection);
  async execute(
    data: Partial<IAuthorizeLearnerInput>,
  ): Promise<IAuthorizeLearnerOutput> {
    const errors = this.validate(data);
    if (errors) {
      throw new ConflictException({
        entity: this.entityName,
        errors,
      });
    }
    const learner = await this.findLearnerById.execute(data.learnerId);
    if (!learner.active) {
      throw new ConflictException({
        error: "Learner is disabled.",
        id: data.learnerId,
      });
    }
    const user = await this.findUserByTokenOperation.execute(data.token);
    if (user.status !== UserStatus.active) {
      throw new ConflictException({
        error: "User isn't active",
        id: user._id,
      });
    }
    const { permissions } =
      await this.findUserRolesPermissionsOperation.execute(user._id);
    if (!permissions.has("learner.*")) {
      throw new ConflictException({
        error: "User doesn't have the required permission",
        userId: user._id,
        permission: "learner.*",
      });
    }
    return;
  }
}
