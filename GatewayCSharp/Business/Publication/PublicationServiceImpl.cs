class PublicationServiceImpl : AbstractService<Publication>, IPublicationService
{
    public IPublicationRepo? PublicationRepo { get; set; }

    public Task<Publication> AddPublication(Publication publication)
    {
        this.Validate(publication);
        return this.PublicationRepo!.Create(publication);
    }

    public Task<List<Publication>> AllPublications => this.PublicationRepo!.GetAll();
}