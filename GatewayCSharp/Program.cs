using Microsoft.EntityFrameworkCore;


namespace GatewayCSharp
{
    class GatewayCSharp
    {
        public static async Task AsyncMain(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            var app = builder.Build();

            var connectionString = builder.Configuration.GetConnectionString("main");

            using (var gatewayContext = new GatewayDbContext()
            {
                ConnectionString = connectionString ?? ""
            })
            {
                IPublicationRepo publicationRepo = new PublicationRepoImpl(gatewayContext);
                List<Publication> publications = await publicationRepo.GetAll();
                foreach(var publication in publications) {
                    Console.WriteLine(publication);
                }
            }
        }
        public static void Main(string[] args)
        {
            AsyncMain(args).Wait();
        }
    }
}

// app.MapGet("/", () => "Hello World!");

// app.Run();