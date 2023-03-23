class PublicationServiceImpl : AbstractService<Publication>, IPublicationService
{
    public IPublicationRepo? PublicationRepo { get; set; }

    public async Task<Publication> AddPublication(Publication publication)
    {
        this.Validate(publication);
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