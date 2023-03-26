using System.Text.Json;

public abstract class AbstractMapper<E> : IMapper where E: Entity
{
    public abstract void MapRoutes(WebApplication app);
    protected ValueTask<E?> ReadFromBody(HttpRequest request) {
        return request.ReadFromJsonAsync<E>(options: new JsonSerializerOptions() { ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.Preserve });
    }
}