class PublicationServiceImpl : IPublicationService
{
    public IPublicationRepo? PublicationRepo { get; set; }
    public Task<List<Publication>> GetAllPublications() => this.PublicationRepo!.GetAll();
}