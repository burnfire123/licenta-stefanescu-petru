import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Learner, LearnerDocument } from "../models/learner";
import { LearnerDTO, learnerJoiSchema } from "../models/learner/dto";
import { User } from "../models/user";
import { UserStatus } from "../models/user/UserStatus";
import { WithCurrentUser } from "../models/user/WithCurrentUser";
import { UserRole } from "../models/userrole";
import FindByIdOperation from "../operations/FindByIdOperation";
import AuthorizeLearnerOperation, {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "../operations/Learner/AuthorizeLearnerOperation";
import { idJoiSchema } from "../utils/validation/id.joischema";
import { ILearnerService } from "./learner.interface";

@Injectable()
export class LearnerService
  extends CRUDService<Learner, LearnerDocument, WithCurrentUser<LearnerDTO>>
  implements ILearnerService
{
  constructor(
    @InjectModel(Learner.name) model,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(UserRole.name) private userRoleModel: Model<UserRole>,
  ) {
    super(model, learnerJoiSchema);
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
  async create(data: WithCurrentUser<LearnerDTO>): Promise<LearnerDocument> {
    await this.validateCreateData(data);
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
    return super.createInternal(
      {
        ...data,
        user,
        active: data.active ?? true,
        configs: data.configs ?? [],
        status: data.status ?? "offline"
      },
    );
  }

  async update(id: string, data: WithCurrentUser<LearnerDTO>): Promise<LearnerDocument> {
    await idJoiSchema.validateAsync(id);
    await this.joiSchema.validateAsync(data);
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
    return super.updateInternal(
      id,
      {
        ...data,
        user,
        active: data.active ?? true,
        configs: data.configs ?? [],
        status: data.status ?? "offline"
      },
    );
  }
}

@Injectable()
export class EventEmittingLearnerService
  extends EmitEventServiceDecorator<Learner, LearnerDocument, WithCurrentUser<LearnerDTO>>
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
