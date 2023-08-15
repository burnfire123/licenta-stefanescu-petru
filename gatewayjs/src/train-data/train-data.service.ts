import { Inject, Injectable } from "@nestjs/common";
import { Db, WithId, ObjectId } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import EmitEventServiceDecorator from "src/business/decorators/EmitEventServiceDecorator";
import { TrainData } from "src/models/TrainData";
import CreateOperation from "src/operations/CreateOperation";
import CreateTrainDataOperation from "src/operations/TrainData/CreateOperation";
import UpdateTrainDataOperation from "src/operations/TrainData/UpdateOperation";
import UpdateOperation from "src/operations/UpdateOperation";
import { EventEmitter } from "stream";
import { ITrainDataService } from "./train-data.interface";

@Injectable()
export class TrainDataService
  extends CRUDService<TrainData>
  implements ITrainDataService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "trainData", {
      paragraph: {
        type: "string",
        presence: true,
      },
      labels: {
        type: "array",
        presence: true,
      },
      articleId: {
        presence: true,
      },
    });
  }
  protected createOperation: CreateOperation<TrainData> =
    new CreateTrainDataOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected updateOperation: UpdateOperation<TrainData> =
    new UpdateTrainDataOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  create(data: Partial<TrainData>): Promise<WithId<TrainData>> {
    return this.createOperation.execute(data);
  }
  update(id: ObjectId, data: TrainData): Promise<WithId<TrainData>> {
    return this.updateOperation.execute({ _id: id, ...data });
  }
}

@Injectable()
export class EventEmittingTrainDataService
  extends EmitEventServiceDecorator<TrainData>
  implements ITrainDataService
{
  service: ITrainDataService;
  constructor(
    @Inject(TrainDataService) service: ITrainDataService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter);
  }
}
