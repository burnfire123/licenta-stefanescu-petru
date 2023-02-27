public interface IPublicationService {
    public Task<List<Publication>> GetAllPublications();
    public Task<Publication> AddPublication(Publication publication);
}