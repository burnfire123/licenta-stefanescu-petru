import { ObjectId } from "mongodb";
import EventEmitter from "events";
import { ICRUDService } from "../crudservice/crudservice.interface";
import { Document } from "mongoose";

export default class EmitEventServiceDecorator<TEntity, TEntityDocument extends Document, TEntityDTO>
  implements ICRUDService<TEntity, TEntityDocument, TEntityDTO>
{
  constructor(
    protected service: ICRUDService<TEntity, TEntityDocument, TEntityDTO>,
    protected eventEmitter: EventEmitter,
    private entityName: string,
  ) {}
  getAll(): Promise<TEntityDocument[]> {
    return this.service.getAll();
  }
  findById(id: string): Promise<TEntityDocument> {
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
  async create(data: TEntityDTO): Promise<TEntityDocument> {
    const result = await this.service.create(data);
    this.emitEvent("create", { id: result.id, data });
    return result;
  }
  async update(id: string, data: TEntityDTO): Promise<TEntityDocument> {
    const result = await this.service.update(id, data);
    this.emitEvent("update", { id, data });
    return result;
  }
  async delete(id: string): Promise<TEntityDocument> {
    const result = await this.service.delete(id);
    this.emitEvent("delete", { id, data: result });
    return result;
  }
}
