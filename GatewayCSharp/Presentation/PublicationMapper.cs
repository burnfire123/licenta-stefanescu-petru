public class PublicationRouteMapper : AbstractMapper<Publication>
{
    IPublicationService PublicationService { get; }

    public PublicationRouteMapper(IPublicationService publicationService)
    {
        PublicationService = publicationService;
    }

    public override void MapRoutes(WebApplication app)
    {
        app.MapGet("/publications", async () => await PublicationService!.AllPublications);
        app.MapPost("/publication", async (HttpRequest request) => await PublicationService!.AddPublication((await request.ReadFromJsonAsync<Publication>())!));
        app.MapDelete("/publication/{publicationId}", async (IdType publicationId) => await PublicationService!.DeletePublication(publicationId));
    }
}