export interface ICreateRepository<TCreateEntityDTO, TEntity> {
  create(data: TCreateEntityDTO): Promise<TEntity>;
}
