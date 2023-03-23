class ArticleMapper : IMapper
{
    public ArticleMapper(IArticleService articleService)
    {
        ArticleService = articleService;
    }

    IArticleService ArticleService { get; }
    
    public void MapRoutes(WebApplication app)
    {
        app.MapPost("/article", async (HttpRequest request) => await ArticleService!.AddArticle((await request.ReadFromJsonAsync<Article>())!));
        app.MapDelete("/publication/{articleId}", async (IdType articleId) => await ArticleService!.DeleteArticle(articleId));
        app.MapGet("/articles", async () => await ArticleService!.AllArticles);

    }
}