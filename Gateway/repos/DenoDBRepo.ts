import { Entity, Validator } from "../models/index.ts";
import Repo from "./AbstractRepo.ts";

export default abstract class DeboDBRepo<E extends Entity> implements Repo<E> {
  constructor(private validator: Validator<E>){}

  find(_id: number): Promise<E | undefined> {
    throw new Error("Method not implemented.");
  }
  findAll(): Promise<E[]> {
    throw new Error("Method not implemented.");
  }
  delete(entity: E): Promise<any> {
    return entity.delete();
  }
  create(entity: E): Promise<E> {
    return entity.save();
  }
  update(entity: E): Promise<E> {
    return entity.update();
  }
}
