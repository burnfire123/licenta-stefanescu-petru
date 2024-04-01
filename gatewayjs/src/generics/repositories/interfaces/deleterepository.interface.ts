export interface IDeleteRepository<TEntity> {
  delete(id: string): Promise<TEntity>;
}
