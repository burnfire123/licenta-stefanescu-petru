import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";
import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { IBaseController } from "./base.controller.interface";
import { Document } from "mongoose";

@Controller()
export abstract class BaseController<
  TEntity,
  TEntityDocument extends Document,
  TEntityDTO,
> implements IBaseController<TEntity, TEntityDocument, TEntityDTO>
{
  constructor(
    protected service: ICRUDService<TEntity, TEntityDocument, TEntityDTO>,
  ) {}
  @Post()
  async create(@Body() data: TEntityDTO): Promise<TEntityDocument> {
    return this.service.create(data);
  }
  @Put(":id")
  async update(
    @Param("id") id: string,
    @Body() data: TEntityDTO,
  ): Promise<TEntityDocument> {
    return this.service.update(id, data);
  }
  @Get()
  getAll(): Promise<TEntityDocument[]> {
    return this.service.getAll();
  }
  @Get(":id")
  findById(@Param("id") id: string): Promise<TEntityDocument> {
    return this.service.findById(id);
  }
  @Delete(":id")
  delete(@Param("id") id: string): Promise<TEntityDocument> {
    return this.service.delete(id);
  }
}
