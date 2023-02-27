using Microsoft.EntityFrameworkCore;


namespace GatewayCSharp
{
    class GatewayCSharp
    {
        static Dictionary<string, object> GetRepos(DbContext dbContext) {
            return new Dictionary<string, object> {
                {"PublicationRepo", new PublicationRepoImpl(dbContext)}
            };
        }

        static Dictionary<string, object> GetServices(Dictionary<string, object> repos)
        {
            var publicationRepo = repos["PublicationRepo"] as IPublicationRepo;
            return new Dictionary<string, object>
            {
                {"PublicationService", new PublicationServiceImpl(){
                    PublicationRepo=publicationRepo
                }}
            };
        }

        static void MapAppRoutes(WebApplication app, Dictionary<string, object> services) {
            var publicationService = services["PublicationService"] as IPublicationService;
            var mappers = new IMapper[]{
                new PublicationRouteMapper(publicationService!)
            };
            foreach(var mapper in mappers) {
                mapper.MapRoutes(app);
            }
        }
        public static void RunApp(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            var app = builder.Build();

            var connectionString = builder.Configuration.GetConnectionString("main");

            using (var gatewayContext = new GatewayDbContext()
            {
                ConnectionString = connectionString ?? ""
            })
            {
                MapAppRoutes(app, GetServices(GetRepos(gatewayContext)));
                app.Run();
            }
        }
        public static void Main(string[] args)
        {
            RunApp(args);
        }
    }
}