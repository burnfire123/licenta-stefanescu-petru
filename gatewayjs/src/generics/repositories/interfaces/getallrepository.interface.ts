export interface IGetAllRepository<TEntity> {
  getAll(): Promise<TEntity[]>;
}
