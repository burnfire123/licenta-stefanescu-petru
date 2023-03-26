class PublicationServiceImpl : AbstractService<Publication>, IPublicationService
{
    public IPublicationRepo? PublicationRepo { get; set; }
    public ICrawlerRepo? CrawlerRepo{ get; set; }

    public async Task<Publication> AddPublication(Publication publication)
    {
        this.Validate(publication);
        Console.WriteLine(publication.Url);
        if(publication.CrawlerId != Guid.Empty) {
            var crawler = await this.CrawlerRepo!.GetById((IdType)publication.CrawlerId!);
            if(crawler is null) {
                throw new Exception($"Crawler having id {publication.CrawlerId} doesn't exist");
            }
            publication.Crawler = crawler;
        }
        Publication result = await this.PublicationRepo!.Create(publication);
        this._logger.LogInformation($"Publication {result} has been created");
        return result;
    }

    public async Task DeletePublication(IdType id)
    {
        await this.PublicationRepo!.Remove(id);
        this._logger.LogInformation($"Publication having id {id} has been deleted.");
    }

    public Task<List<Publication>> AllPublications => this.PublicationRepo!.GetAll();
}