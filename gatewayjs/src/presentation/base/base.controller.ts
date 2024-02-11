import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { ICRUDService } from "../../business/crudservice/crudservice.interface";
import { IBaseController } from "./base.controller.interface";
import { Document } from "mongoose";

@Controller()
export abstract class BaseController<TEntity extends Document, TEntityDTO> implements IBaseController<TEntity, TEntityDTO> {
  constructor(protected service: ICRUDService<TEntity, TEntityDTO>) {}
  @Post()
  create(@Body() data: TEntityDTO): Promise<TEntity> {
    return this.service.create(data);
  }
  @Put(":id")
  update(@Param("id") id: string, @Body() data: TEntityDTO): Promise<TEntity> {
    return this.service.update(id, data);
  }
  @Get()
  getAll(): Promise<TEntity[]> {
    return this.service.getAll();
  }
  @Get(":id")
  findById(@Param("id") id: string): Promise<TEntity> {
    return this.service.findById(id);
  }
  @Delete(":id")
  delete(@Param("id") id: string): Promise<TEntity> {
    return this.service.delete(id);
  }
}
