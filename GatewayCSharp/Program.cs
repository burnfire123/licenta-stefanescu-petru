using System.Text;
using Microsoft.EntityFrameworkCore;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;

namespace GatewayCSharp
{
    class GatewayCSharp
    {
        static IPublicationService PublicationService{ get; set; }
        static IArticleService ArticleService{ get; set; }
        static void MapAppRoutes(WebApplication app) {
            var publicationService = app.Services.GetService<IPublicationService>();
            var articleService = app.Services.GetService<IArticleService>();
            var mappers = new IMapper[]{
                new PublicationRouteMapper(publicationService!),
                new ArticleMapper(articleService!)
            };
            foreach(var mapper in mappers) {
                mapper.MapRoutes(app);
            }
        }
        static void PrepareServices(DbContext dbContext) {
            IPublicationRepo publicationRepo = new PublicationRepoImpl(dbContext);
            IArticleRepo articleRepo = new ArticleRepoImpl(dbContext);
            PublicationService = new PublicationServiceImpl(){PublicationRepo=publicationRepo, Validator=new PublicationValidator()};
            ArticleService = new ArticleServiceImpl(){ArticleRepo=articleRepo, Validator=new ArticleValidator()};
        }
        public static WebApplication PrepareApp(WebApplicationBuilder appBuilder) {
            appBuilder.Services.AddSingleton(PublicationService);
            appBuilder.Services.AddSingleton(ArticleService);
            WebApplication app = appBuilder.Build();
            MapAppRoutes(app);
            return app;
        }
        public static void PrepareRabbitMQConsumers(WebApplicationBuilder builder) {
            var connectionFactory = new ConnectionFactory() { Uri = new Uri(builder.Configuration.GetConnectionString("rmq")!) };
            using var connection = connectionFactory.CreateConnection();
            using var rmqModel = connection.CreateModel();
            // Receive articles queue
            const string ArticlesQueueName = "articles";
            rmqModel.QueueDeclare(queue: ArticlesQueueName, durable: true, exclusive: false, autoDelete: false, arguments: null);
            var consumer = new EventingBasicConsumer(rmqModel);
            consumer.Received += (model, ea) =>
            {
                var body = ea.Body.ToArray();
                var message = Encoding.UTF8.GetString(body);
                Console.WriteLine($"Received message {message}");
            };

            rmqModel.BasicConsume(ArticlesQueueName, autoAck: true, consumer);
        }
        public static void RunApp(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var connectionString = builder.Configuration.GetConnectionString("db");

            using (var gatewayContext = new GatewayDbContext()
            {
                ConnectionString = connectionString ?? ""
            })
            {
                PrepareServices(gatewayContext);
                PrepareRabbitMQConsumers(builder);
                Console.WriteLine("Started RMQ consumers");
                var app = PrepareApp(builder);
                Console.WriteLine("Starting HTTP server");
                app.Run();
            }
        }
        public static void Main(string[] args)
        {
            RunApp(args);
        }
    }
}