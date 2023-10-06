import { Operation } from "../Operation";
import FindByIdOperation from "../FindByIdOperation";
import FindUserByTokenOperation from "../User/FindUserByTokenOperation";
import FindUserRolesPermissionsOperation from "../User/FindUserRolesPermissionsOperation";
import { ConflictException } from "@nestjs/common";
import { Learner } from "../../models/Learner";
import { User, UserRole, UserStatus } from "../../models/User";
import { Model } from "mongoose";

export type IAuthorizeLearnerInput = { learnerId: string; token: string };
export type IAuthorizeLearnerOutput = void;

export default class AuthorizeLearnerOperation extends Operation<
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput
> {
  constructor(
    private learnerModel: Model<Learner>,
    private userModel: Model<User>,
    private userRoleModel: Model<UserRole>,
  ) {
    super();
  }
  private findLearnerById: FindByIdOperation<Learner> = new FindByIdOperation(
    this.learnerModel,
  );
  private findUserByTokenOperation: FindUserByTokenOperation =
    new FindUserByTokenOperation(this.userModel);
  private findUserRolesPermissionsOperation: FindUserRolesPermissionsOperation =
    new FindUserRolesPermissionsOperation(this.userRoleModel);
  async execute(
    data: Partial<IAuthorizeLearnerInput>,
  ): Promise<IAuthorizeLearnerOutput> {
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
        id: user.id,
      });
    }
    const { permissions } =
      await this.findUserRolesPermissionsOperation.execute(user.id);
    if (!permissions.has("learner.*")) {
      throw new ConflictException({
        error: "User doesn't have the required permission",
        userId: user.id,
        permission: "learner.*",
      });
    }
    return;
  }
}
