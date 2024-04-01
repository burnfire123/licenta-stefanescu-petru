export interface IUpdateService<TEntity, TEntityDTO> {
  update(id: string, data: TEntityDTO): Promise<TEntity>;
}
