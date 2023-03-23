class ArticleServiceImpl : AbstractService<Article>, IArticleService
{
    public IArticleRepo? ArticleRepo{ get; set; }
    public IPublicationRepo? PublicationRepo { get; set; }
    public async Task<Article> AddArticle(Article data)
    {
        this.Validate(data);
        Publication? publication = await this.PublicationRepo!.GetById(data.PublicationId);
        if(publication is null) {
            throw new Exception($"Publication {data.PublicationId} doesn't exist.");
        }
        var result = await this.ArticleRepo!.Create(data);
        this._logger.LogInformation($"Article {result} has been created.");
        return result;
    }

    public async Task DeleteArticle(IdType id)
    {
        await this.ArticleRepo!.Remove(id);
        this._logger.LogInformation($"Article having id {id} has been deleted.");
    }

    public Task<List<Article>> AllArticles => this.ArticleRepo!.GetAll();
}