using Microsoft.EntityFrameworkCore;

class ArticleRepoImpl : RepoImpl<Article>, IArticleRepo
{
    public ArticleRepoImpl(DbContext dbContext) : base(dbContext)
    {
    }
}
