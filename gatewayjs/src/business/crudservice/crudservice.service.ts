import { ConflictException } from "@nestjs/common";
import mongoose, { Document, Model } from "mongoose";
import FindByIdOperation from "../../operations/FindByIdOperation";
import GetAllOperation from "../../operations/GetAllOperation";
import { ICRUDService } from "./crudservice.interface";

export default abstract class CRUDService<T extends Document>
  implements ICRUDService<T>
{
  private getAllOperation: GetAllOperation<T> = new GetAllOperation(this.model);
  private findByIdOperation: FindByIdOperation<T> = new FindByIdOperation(
    this.model,
  );
  constructor(protected readonly model: Model<T>) {}
  private async validationErrorWrapper(fn: () => Promise<any>): Promise<T> {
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
  async create(data: T): Promise<T> {
    const result = await this.validationErrorWrapper(() =>
      this.model.create(data),
    );
    return this.findById(result.id);
  }
  async update(id: string, data: T): Promise<T> {
    await this.findById(id);
    await this.validationErrorWrapper(() =>
      this.model.updateOne(
        {
          _id: id,
        },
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
  getAll(): Promise<T[]> {
    return this.getAllOperation.execute();
  }
  async findById(id: string): Promise<T> {
    return this.findByIdOperation.execute(id);
  }
  async delete(id: string): Promise<T> {
    const result = await this.findById(id);
    await result.deleteOne();
    return result;
  }
}
