using Microsoft.EntityFrameworkCore;

class PublicationRepoImpl : RepoImpl<Publication>, IPublicationRepo
{
    public PublicationRepoImpl(DbContext dbContext) : base(dbContext)
    {
    }
}