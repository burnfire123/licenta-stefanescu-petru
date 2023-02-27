class PublicationServiceImpl : IPublicationService
{
    public IPublicationRepo? PublicationRepo { get; set; }

    public Task<Publication> AddPublication(Publication publication)
    {
        return this.PublicationRepo!.Create(publication);
    }

    public Task<List<Publication>> GetAllPublications() => this.PublicationRepo!.GetAll();
}