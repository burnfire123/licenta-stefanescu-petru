import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { WithId, ObjectId } from "mongodb";
import { ICRUDService } from "../../business/crudservice/crudservice.interface";
import { EntityName } from "../../models/EntityName";

@Controller()
export abstract class BaseController<T> implements ICRUDService<T> {
  constructor(protected service: ICRUDService<T>) {}
  entityName: EntityName = this.service.entityName;
  @Post()
  create(@Body() data: T): Promise<WithId<T>> {
    return this.service.create(data);
  }
  @Put(":id")
  update(@Param("id") id: ObjectId, @Body() data: T): Promise<WithId<T>> {
    return this.service.update(id, data);
  }
  @Get()
  getAll(): Promise<WithId<T>[]> {
    return this.service.getAll();
  }
  @Get(":id")
  findById(@Param("id") id: ObjectId): Promise<WithId<T>> {
    return this.service.findById(id);
  }
  @Delete(":id")
  delete(@Param("id") id: ObjectId): Promise<WithId<T>> {
    return this.service.delete(id);
  }
}
