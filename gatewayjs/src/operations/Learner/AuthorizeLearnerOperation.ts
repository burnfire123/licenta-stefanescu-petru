import { Operation } from "../Operation";
import FindByIdOperation from "../FindByIdOperation";
import FindUserByTokenOperation from "../User/FindUserByTokenOperation";
import FindUserRolesPermissionsOperation from "../User/FindUserRolesPermissionsOperation";
import { UnauthorizedException } from "@nestjs/common";
import { Model } from "mongoose";
import { Learner } from "../../models/learner";
import { User, UserDocument } from "../../models/user";
import { UserRole } from "../../models/userrole";
import { UserStatus } from "src/src/models/user/UserStatus";
import { IsMongoId, IsNotEmpty, IsString } from "class-validator";

export class IAuthorizeLearnerInput {
  @IsString()
  @IsMongoId()
  learnerId: string;
  @IsString()
  @IsNotEmpty()
  token: string
};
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
    let learner: Learner;
    try {
      learner = await this.findLearnerById.execute(data.learnerId);
    } catch {
      throw new UnauthorizedException({
        error: "Learner not found.",
        id: data.learnerId,
      });
    }
    if (!learner.active) {
      throw new UnauthorizedException({
        error: "Learner is disabled.",
        id: data.learnerId,
      });
    }
    if (learner.status !== "offline") {
      throw new UnauthorizedException({
        error: "Learner is already online",
        id: data.learnerId,
      });
    }
    let user: UserDocument;
    try {
      user = await this.findUserByTokenOperation.execute(data.token);
    } catch {
      throw new UnauthorizedException({
        error: "User not found",
        token: data.token,
      });
    }
    if (user.status !== UserStatus.active) {
      throw new UnauthorizedException({
        error: "User isn't active",
        id: user.id,
      });
    }
    let permissions: Set<string>;
    const noPermissionException = new UnauthorizedException({
      error: "User doesn't have the required permission",
      userId: user.id,
      permission: "learner.*",
    });
    try {
      ({ permissions } = await this.findUserRolesPermissionsOperation.execute(
        user.id,
      ));
    } catch {
      throw noPermissionException;
    }
    if (!permissions.has("learner.*")) {
      throw noPermissionException;
    }
    return;
  }
}
