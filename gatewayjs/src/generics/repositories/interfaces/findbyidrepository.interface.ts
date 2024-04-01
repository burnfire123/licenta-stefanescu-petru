export interface IFindByIdRepository<TEntity> {
  findById(id: string): Promise<TEntity>;
}
