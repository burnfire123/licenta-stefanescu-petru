export interface ICreateService<Entity> {
  create(data: Entity): Promise<Entity>;
}

export interface IGetAllService<Entity> {
  getAll(): Promise<Entity[]>;
}

export interface IFindByIdService<Entity> {
  findById(id: string): Promise<Entity>;
}

export interface IDeleteService<Entity> {
  delete(id: string): Promise<Entity>;
}

export interface IUpdateService<Entity> {
  update(id: string, data: Entity): Promise<Entity>;
}
export interface ICRUDService<T>
  extends ICreateService<T>,
    IUpdateService<T>,
    IGetAllService<T>,
    IFindByIdService<T>,
    IDeleteService<T> {}
