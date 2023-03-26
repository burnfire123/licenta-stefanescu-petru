using System.Text;
using Microsoft.EntityFrameworkCore;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;
using System.Text.Json;

namespace GatewayCSharp
{
    class GatewayCSharp
    {
        static IPublicationService? PublicationService { get; set; }
        static IArticleService? ArticleService { get; set; }
        static ICrawlerService? CrawlerService{ get; set; }
        static void MapAppRoutes(WebApplication app)
        {
            var publicationService = app.Services.GetService<IPublicationService>();
            var articleService = app.Services.GetService<IArticleService>();
            var crawlerService = app.Services.GetService<ICrawlerService>();
            var mappers = new IMapper[]{
                new PublicationRouteMapper(publicationService!),
                new ArticleMapper(articleService!),
                new CrawlerMapper(crawlerService!)
            };
            foreach (var mapper in mappers)
            {
                mapper.MapRoutes(app);
            }
        }
        static void PrepareServices(DbContext dbContext)
        {
            IPublicationRepo publicationRepo = new PublicationRepoImpl(dbContext);
            IArticleRepo articleRepo = new ArticleRepoImpl(dbContext);
            ICrawlerRepo crawlerRepo = new CrawlerRepoImpl(dbContext);
            PublicationService = new PublicationServiceImpl() { PublicationRepo = publicationRepo, CrawlerRepo = crawlerRepo, Validator = new PublicationValidator() };
            ArticleService = new ArticleServiceImpl() { ArticleRepo = articleRepo, PublicationRepo = publicationRepo, Validator = new ArticleValidator() };
            CrawlerService = new CrawlerServiceImpl() { CrawlerRepo = crawlerRepo, Validator = new CrawlerValidator() };
        }
        public static WebApplication PrepareApp(WebApplicationBuilder appBuilder)
        {
            appBuilder.Services.AddSingleton(PublicationService!);
            appBuilder.Services.AddSingleton(ArticleService!);
            appBuilder.Services.AddSingleton(CrawlerService!);
            WebApplication app = appBuilder.Build();
            MapAppRoutes(app);
            return app;
        }
        public static void PrepareRabbitMQConsumers(WebApplicationBuilder builder, IModel model)
        {
            // Receive articles queue
            const string ArticlesQueueName = "articles";
            model.BasicQos(0, 1, true);
            model.QueueDeclare(queue: ArticlesQueueName, durable: true, exclusive: false, autoDelete: false, arguments: null);
            var consumer = new EventingBasicConsumer(model);
            consumer.Received += (model, ea) =>
            {
                var body = ea.Body.ToArray();
                var message = Encoding.UTF8.GetString(body);
                var queueName = ea.RoutingKey;
                if(queueName.CompareTo("articles")==0) {
                    var article = JsonSerializer.Deserialize<Article>(message)!;
                    try {
                        ArticleService!.AddArticle(article);
                    } catch (Exception ex) {
                        Console.WriteLine(ex);
                    }
                }
            };

            model.BasicConsume(ArticlesQueueName, autoAck: true, consumer);
        }
        public static void RunApp(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var dbConnectionString = builder.Configuration.GetConnectionString("db");
            var rmqConnectionString = builder.Configuration.GetConnectionString("rmq");
            var connectionFactory = new ConnectionFactory() { Uri = new Uri(rmqConnectionString!), ConsumerDispatchConcurrency=1 };
            using (var gatewayContext = new GatewayDbContext()
            {
                ConnectionString = dbConnectionString ?? ""
            })
            using (var rmqConnection = connectionFactory.CreateConnection())
            using (var rmqModel = rmqConnection.CreateModel())
            {
                PrepareServices(gatewayContext);
                PrepareRabbitMQConsumers(builder, rmqModel);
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