class CrawlerMapper : AbstractMapper<Crawler>
{
    ICrawlerService? CrawlerService;

    public CrawlerMapper(ICrawlerService crawlerService)
    {
        this.CrawlerService = crawlerService;
    }

    public override void MapRoutes(WebApplication app)
    {
        app.MapPost("/crawler", async (HttpRequest request) => this.CrawlerService!.AddCrawler((await this.ReadFromBody(request))!));
    }
}