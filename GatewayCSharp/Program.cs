using Microsoft.EntityFrameworkCore;


namespace GatewayCSharp
{
    class GatewayCSharp
    {

        static void MapAppRoutes(WebApplication app) {
            var publicationService = app.Services.GetService<IPublicationService>();
            var mappers = new IMapper[]{
                new PublicationRouteMapper(publicationService!)
            };
            foreach(var mapper in mappers) {
                mapper.MapRoutes(app);
            }
        }
        public static WebApplication PrepareApp(WebApplicationBuilder appBuilder, DbContext dbContext) {
            IPublicationRepo publicationRepo = new PublicationRepoImpl(dbContext);
            IPublicationService publicationService = new PublicationServiceImpl(){PublicationRepo=publicationRepo, Validator=new PublicationValidator()};
            appBuilder.Services.AddSingleton(publicationService);
            WebApplication app = appBuilder.Build();
            MapAppRoutes(app);
            return app;
        }
        public static void RunApp(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var connectionString = builder.Configuration.GetConnectionString("main");

            using (var gatewayContext = new GatewayDbContext()
            {
                ConnectionString = connectionString ?? ""
            })
            {
                var app = PrepareApp(builder, gatewayContext);
                app.Run();
            }
        }
        public static void Main(string[] args)
        {
            RunApp(args);
        }
    }
}