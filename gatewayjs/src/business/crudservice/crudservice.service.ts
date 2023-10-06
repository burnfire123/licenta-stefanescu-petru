import { Document, Model } from "mongoose";
import FindByIdOperation from "../../operations/FindByIdOperation";
import GetAllOperation from "../../operations/GetAllOperation";
import { ICRUDService } from "./crudservice.interface";

export default abstract class CRUDService<T extends Document>
  implements ICRUDService<T>
{
  private getAllOperation: GetAllOperation<T> = new GetAllOperation(
    this.model,
    this.fieldsToPopulate,
  );
  private findByIdOperation: FindByIdOperation<T> = new FindByIdOperation(
    this.model,
    this.fieldsToPopulate,
  );
  constructor(
    protected readonly model: Model<T>,
    protected readonly fieldsToPopulate: string[] = [],
  ) {}
  create(data: T): Promise<T> {
    return this.model.create(data);
  }
  async update(id: string, data: T): Promise<T> {
    await this.findById(id);
    return this.model.findByIdAndUpdate(id, {
      $set: data,
    });
  }
  getAll(): Promise<T[]> {
    return this.getAllOperation.execute();
  }
  async findById(id: string): Promise<T> {
    return this.findByIdOperation.execute(id);
  }
  async delete(id: string): Promise<T> {
    await this.findById(id);
    return this.model.findByIdAndDelete(id);
  }
}
