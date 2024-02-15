import Joi from "joi";
import { Document, Model } from "mongoose";
import { idJoiSchema } from "../../utils/validation/id.joischema";
import FindByIdOperation from "../../operations/FindByIdOperation";
import GetAllOperation from "../../operations/GetAllOperation";
import { ICRUDService } from "./crudservice.interface";

export default abstract class CRUDService<TEntity, TEntityDocument extends Document, TEntityDTO extends object>
  implements ICRUDService<TEntity, TEntityDocument, TEntityDTO>
{
  private getAllOperation: GetAllOperation<TEntityDocument> = new GetAllOperation(this.model);
  private findByIdOperation: FindByIdOperation<TEntityDocument> = new FindByIdOperation(
    this.model,
  );
  constructor(protected readonly model: Model<TEntityDocument>, protected readonly joiSchema: Joi.Schema) { }
  protected async validateCreateData(data: TEntityDTO) {
    return this.joiSchema.validateAsync(data, { abortEarly: false });
  }
  async create(data: TEntityDTO): Promise<TEntityDocument> {
    await this.validateCreateData(data);
    const result = await this.model.create(data);
    return this.findById(result.id);
  }
  protected async validateUpdateData(id: string, data: TEntityDTO) {
    return Promise.all([idJoiSchema.validateAsync(id), this.joiSchema.validateAsync(data, { abortEarly: false })]);
  }
  async update(id: string, data: TEntityDTO): Promise<TEntityDocument> {
    await this.validateUpdateData(id, data);
    const result = await this.findById(id);
    await result.updateOne(
      {
        $set: data,
      },
      {
        runValidators: true,
      },
    );
    return this.findById(id);
  }
  async getAll(): Promise<TEntityDocument[]> {
    return this.getAllOperation.execute();
  }
  async findById(id: string): Promise<TEntityDocument> {
    return this.findByIdOperation.execute(id);
  }
  async delete(id: string): Promise<TEntityDocument> {
    const result = await this.findById(id);
    await result.deleteOne();
    return result;
  }
  protected async createInternal(data: TEntity): Promise<TEntityDocument> {
    const result = await this.model.create(data);
    return this.findById(result.id);
  }
  protected async updateInternal(id: string, data: TEntity): Promise<TEntityDocument> {
    const result = await this.findById(id);
    await result.updateOne(
      {
        $set: data,
      },
      {
        runValidators: true,
      },
    );
    return this.findById(id);
  }
}
