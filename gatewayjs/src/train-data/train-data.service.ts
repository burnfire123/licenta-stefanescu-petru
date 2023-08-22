import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { EventEmitter } from "stream";
import { CRUDService } from "../business/crudservice/crudservice";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { TrainData } from "../models/TrainData";
import { WithId } from "../models/WithId";
import CreateOperation from "../operations/CreateOperation";
import CreateTrainDataOperation from "../operations/TrainData/CreateOperation";
import UpdateTrainDataOperation from "../operations/TrainData/UpdateOperation";
import UpdateOperation from "../operations/UpdateOperation";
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
  update(id: string, data: TrainData): Promise<WithId<TrainData>> {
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
