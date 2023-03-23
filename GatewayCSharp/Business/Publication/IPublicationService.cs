public interface IPublicationService {
    public Task<List<Publication>> AllPublications { get; }

    public Task<Publication> AddPublication(Publication publication);
    public Task DeletePublication(IdType id);
}