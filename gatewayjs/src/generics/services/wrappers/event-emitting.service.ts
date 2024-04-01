import { ObjectId } from "mongodb";
import EventEmitter from "events";
import { ICRUDService } from "../interfaces/crudservice.interface";

export default class EventEmittingService<
  TEntity extends { id: string },
  TEntityCreateDTO,
  TEntityUpdateDTO,
> implements ICRUDService<TEntity, TEntityCreateDTO, TEntityUpdateDTO>
{
  constructor(
    protected service: ICRUDService<
      TEntity,
      TEntityCreateDTO,
      TEntityUpdateDTO
    >,
    protected eventEmitter: EventEmitter,
    private entityName: string,
  ) { }
  getAll(): Promise<TEntity[]> {
    return this.service.getAll();
  }
  findById(id: string): Promise<TEntity> {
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
  async create(data: TEntityCreateDTO): Promise<TEntity> {
    const result = await this.service.create(data);
    this.emitEvent("create", { id: result.id, data });
    return result;
  }
  async update(id: string, data: TEntityUpdateDTO): Promise<TEntity> {
    const result = await this.service.update(id, data);
    this.emitEvent("update", { id, data });
    return result;
  }
  async delete(id: string): Promise<TEntity> {
    const result = await this.service.delete(id);
    this.emitEvent("delete", { id, data: result });
    return result;
  }
}
