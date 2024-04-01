export interface IGetAllService<TEntity> {
  getAll(): Promise<TEntity[]>;
}
