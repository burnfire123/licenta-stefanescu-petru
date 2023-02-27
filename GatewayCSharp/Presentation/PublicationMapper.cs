public class PublicationRouteMapper : IMapper
{
    IPublicationService PublicationService { get; }

    public PublicationRouteMapper(IPublicationService publicationService)
    {
        PublicationService = publicationService;
    }

    public void MapRoutes(WebApplication app)
    {
        app.MapGet("/publications", async () => await PublicationService!.GetAllPublications());
        app.MapPost("/publication", async (HttpRequest request) => await PublicationService!.AddPublication((await request.ReadFromJsonAsync<Publication>())!));
    }
}