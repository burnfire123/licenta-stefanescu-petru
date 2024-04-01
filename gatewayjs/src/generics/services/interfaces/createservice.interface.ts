export interface ICreateService<TEntity, TEntityDTO> {
  create(data: TEntityDTO): Promise<TEntity>;
}
