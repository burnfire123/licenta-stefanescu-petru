using Microsoft.EntityFrameworkCore;

class CrawlerRepoImpl : RepoImpl<Crawler>, ICrawlerRepo
{
    public CrawlerRepoImpl(DbContext dbContext) : base(dbContext)
    {
    }
}