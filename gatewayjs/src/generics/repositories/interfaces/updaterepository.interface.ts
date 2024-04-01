export interface IUpdateRepository<TUpdateEntityDTO, TEntity> {
  update(id: string, data: TUpdateEntityDTO): Promise<TEntity>;
}
