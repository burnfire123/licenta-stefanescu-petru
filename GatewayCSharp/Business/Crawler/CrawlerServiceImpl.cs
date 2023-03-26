public class CrawlerServiceImpl : AbstractService<Crawler>, ICrawlerService
{
    public ICrawlerRepo? CrawlerRepo{ get; set; }

    public async Task<Crawler> AddCrawler(Crawler entity)
    {
        this.Validate(entity);
        var result = await this.CrawlerRepo!.Create(entity);
        this._logger.LogInformation($"Crawler {result} has been added.");
        return result;
    }
}