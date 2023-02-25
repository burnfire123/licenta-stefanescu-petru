using Microsoft.EntityFrameworkCore;

abstract class RepoImpl<E> : IRepo<E> where E : Entity
{
    protected DbContext? DbContext { get; set; }
    public RepoImpl(DbContext dbContext) {
        this.DbContext = dbContext;
    }
    public Task<E> Create(E entity)
    {
        DbContext!.Add(entity);
        DbContext.SaveChanges();
        return this.GetById(entity.Id)!;
    }

    public Task<List<E>> GetAll()
    {
        return DbContext!.Set<E>().ToListAsync();
    }

    public Task<E?> GetById(IdType id)
    {
        return DbContext!.FindAsync<E>(id).AsTask();
    }

    public async Task Remove(IdType id)
    {
        var entity = await this.GetById(id);
        if (entity is null)
        {
            throw new NotFoundException();
        }
        DbContext!.Remove(entity);
        DbContext!.SaveChanges();
        return;
    }

    public async Task<E> Update(IdType id, E entity)
    {
        var foundEntity = await this.GetById(id);
        if(foundEntity is null) {
            throw new NotFoundException();
        }
        DbContext!.Update<E>(entity);
        await DbContext!.SaveChangesAsync();

        return (await this.GetById(id))!;
    }
}