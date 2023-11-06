import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Learner } from "../models/Learner";
import { User, UserRole, UserStatus, WithCurrentUser } from "../models/User";
import FindByIdOperation from "../operations/FindByIdOperation";
import AuthorizeLearnerOperation, {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "../operations/Learner/AuthorizeLearnerOperation";
import { ILearnerService } from "./learner.interface";

@Injectable()
export class LearnerService
  extends CRUDService<Learner>
  implements ILearnerService
{
  constructor(
    @InjectModel(Learner.name) model,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(UserRole.name) private userRoleModel: Model<UserRole>,
  ) {
    super(model);
  }
  authorizeLearner(
    args: IAuthorizeLearnerInput,
  ): Promise<IAuthorizeLearnerOutput> {
    return this.authorizeLearnerOperation.execute(args);
  }
  private findUserByIdOperation: FindByIdOperation<User> =
    new FindByIdOperation(this.userModel);
  private authorizeLearnerOperation: AuthorizeLearnerOperation =
    new AuthorizeLearnerOperation(
      this.model,
      this.userModel,
      this.userRoleModel,
    );
  async create(data: WithCurrentUser<Learner>): Promise<Learner> {
    if (!data.currentUser) {
      throw new ConflictException({
        error: "User not provided",
      });
    }
    if (data.currentUser.status === UserStatus.disabled) {
      throw new ConflictException({
        error: "User is disabled",
      });
    }
    const user = await this.findUserByIdOperation.execute(data.currentUser.id);
    delete data.currentUser;
    return super.create(
      Object.assign({
        ...data,
        user,
      }),
    );
  }

  async update(id: string, data: WithCurrentUser<Learner>): Promise<Learner> {
    const currentLearner = await this.findById(id);
    const currentUser = data?.currentUser || currentLearner.user;
    if (!currentUser) {
      throw new ConflictException({
        error: "User not provided",
      });
    }
    if (currentUser.status === UserStatus.disabled) {
      throw new ConflictException({
        error: "User is disabled",
      });
    }
    const user = await this.findUserByIdOperation.execute(currentUser.id);
    delete data.currentUser;
    return super.update(
      id,
      Object.assign({
        ...data,
        user,
      }),
    );
  }
}

@Injectable()
export class EventEmittingLearnerService
  extends EmitEventServiceDecorator<Learner>
  implements ILearnerService
{
  service: ILearnerService;
  constructor(
    @Inject(LearnerService) service: ILearnerService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter, Learner.name);
  }
  authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
    return this.service.authorizeLearner(args);
  }
}
