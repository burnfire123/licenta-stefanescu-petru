import { ConflictException } from "@nestjs/common";
import mongoose, { Document, Model } from "mongoose";
import FindByIdOperation from "../../operations/FindByIdOperation";
import GetAllOperation from "../../operations/GetAllOperation";
import { ICRUDService } from "./crudservice.interface";

export default abstract class CRUDService<TEntity extends Document, TEntityDTO>
  implements ICRUDService<TEntity, TEntityDTO>
{
  private getAllOperation: GetAllOperation<TEntity> = new GetAllOperation(this.model);
  private findByIdOperation: FindByIdOperation<TEntity> = new FindByIdOperation(
    this.model,
  );
  constructor(protected readonly model: Model<TEntity>) {}
  private async validationErrorWrapper(fn: () => Promise<any>): Promise<TEntity> {
    try {
      const result = await fn();
      return result;
    } catch (err) {
      if (err instanceof mongoose.Error.ValidationError) {
        throw new ConflictException({
          error: err.errors,
          entity: this.model.name,
        });
      }
      throw err;
    }
  }
  async create(data: TEntityDTO): Promise<TEntity> {
    const result = await this.validationErrorWrapper(() =>
      this.model.create(data),
    );
    return this.findById(result.id);
  }
  async update(id: string, data: TEntityDTO): Promise<TEntity> {
    const result = await this.findById(id);
    await this.validationErrorWrapper(() =>
      result.updateOne(
        {
          $set: data,
        },
        {
          runValidators: true,
        },
      ),
    );
    return this.findById(id);
  }
  getAll(): Promise<TEntity[]> {
    return this.getAllOperation.execute();
  }
  async findById(id: string): Promise<TEntity> {
    return this.findByIdOperation.execute(id);
  }
  async delete(id: string): Promise<TEntity> {
    const result = await this.findById(id);
    await result.deleteOne();
    return result;
  }
}
