export interface IFindByIdService<TEntity> {
  findById(id: string): Promise<TEntity>;
}
