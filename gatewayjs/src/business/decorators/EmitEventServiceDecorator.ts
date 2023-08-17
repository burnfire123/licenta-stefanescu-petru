import { WithId, ObjectId } from "mongodb";
import EventEmitter from "events";
import { EntityName } from "../../models/EntityName";
import { ICRUDService } from "../crudservice/crudservice.interface";

export default class EmitEventServiceDecorator<T> implements ICRUDService<T> {
  constructor(
    protected service: ICRUDService<T>,
    protected eventEmitter: EventEmitter,
  ) {}
  entityName: EntityName = this.service.entityName;
  getAll(): Promise<WithId<T>[]> {
    return this.service.getAll();
  }
  findById(id: ObjectId): Promise<WithId<T>> {
    return this.service.findById(id);
  }
  private emitEvent(
    eventType: string,
    payload: {
      id: string | ObjectId;
      data: unknown;
    },
  ) {
    this.eventEmitter.emit(eventType, {
      payload,
      entityName: this.entityName,
    });
  }
  async create(data: T): Promise<WithId<T>> {
    const result = await this.service.create(data);
    this.emitEvent("create", { id: result._id, data });
    return result;
  }
  async update(id: ObjectId, data: T): Promise<WithId<T>> {
    const result = await this.service.update(id, data);
    this.emitEvent("update", { id, data });
    return result;
  }
  async delete(id: ObjectId): Promise<WithId<T>> {
    const result = await this.service.delete(id);
    this.emitEvent("delete", { id, data: result });
    return result;
  }
}
