class ArticleMapper : AbstractMapper<Article>
{
    public ArticleMapper(IArticleService articleService)
    {
        ArticleService = articleService;
    }

    IArticleService ArticleService { get; }
    
    public override void MapRoutes(WebApplication app)
    {
        app.MapPost("/article", async (HttpRequest request) => await ArticleService!.AddArticle((await request.ReadFromJsonAsync<Article>())!));
        app.MapDelete("/article/{articleId}", async (IdType articleId) => await ArticleService!.DeleteArticle(articleId));
        app.MapGet("/articles", async () => await ArticleService!.AllArticles);

    }
}