export interface IDeleteService<TEntity> {
  delete(id: string): Promise<TEntity>;
}
