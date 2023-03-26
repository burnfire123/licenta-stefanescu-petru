public interface IRepo<E> where E: Entity
{
    Task<E> Create(E entity);
    Task<E> Update(IdType id, E entity);
    Task Remove(IdType id);
    Task<E?> GetById(IdType id);
    Task<List<E>> GetAll();
}