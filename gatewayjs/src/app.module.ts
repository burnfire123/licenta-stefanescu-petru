import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ArticleService } from "./article/article.service";
import { ConfigModule } from "@nestjs/config";
import { dbConnectionProvider } from "./providers/db-provider/db-provider";
import { ArticleController } from "./article/article.controller";
import { rmqProvider } from "./providers/rmqprovider/rmqprovider";
import { CrawlerService } from "./crawler/crawler.service";
import { CrawlerController } from "./crawler/crawler.controller";
import { ContentFilterService } from "./content-filter/content-filter.service";
import { ContentFilterController } from "./content-filter/content-filter.controller";
import {
  EventEmittingLearnerService,
  LearnerService,
} from "./learner/learner.service";
import { LearnerController } from "./learner/learner.controller";
import { learnerEventEmitter } from "./providers/learner-event-emitter/learner-event-emitter";
import { PermissionService } from "./permission/permission.service";
import { PermissionController } from "./permission/permission.controller";
import { PublicationService } from "./publication/publication.service";
import { PublicationController } from "./publication/publication.controller";
import { RejectedContentService } from "./rejected-content/rejected-content.service";
import { RejectedContentController } from "./rejected-content/rejected-content.controller";
import { RoleService } from "./role/role.service";
import { RoleController } from "./role/role.controller";
import {
  EventEmittingTargetService,
  TargetService,
} from "./target/target.service";
import { TargetController } from "./target/target.controller";
import {
  EventEmittingTrainDataService,
  TrainDataService,
} from "./train-data/train-data.service";
import { TrainDataController } from "./train-data/train-data.controller";
import { UserService } from "./user/user.service";
import { UserController } from "./user/user.controller";
import { redisConnection } from "./providers/redis-connection/redis-connection";
import { RateLimitService } from "./rate-limit/rate-limit.service";
import { RateLimitMiddleware } from "./rate-limit/rate-limit.middleware";
import { AuthorizationService } from "./authorization/authorization.service";
import { AuthorizationMiddleware } from "./authorization/authorization.middleware";
import { LearnerGateway } from "./learner/learner.gateway";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [
    AppController,
    ArticleController,
    CrawlerController,
    ContentFilterController,
    LearnerController,
    PermissionController,
    PublicationController,
    RejectedContentController,
    RoleController,
    TargetController,
    TrainDataController,
    UserController,
  ],
  providers: [
    AppService,
    ArticleService,
    dbConnectionProvider,
    rmqProvider,
    CrawlerService,
    ContentFilterService,
    LearnerService,
    EventEmittingLearnerService,
    learnerEventEmitter,
    PermissionService,
    PublicationService,
    RejectedContentService,
    RoleService,
    TargetService,
    EventEmittingTargetService,
    TrainDataService,
    EventEmittingTrainDataService,
    UserService,
    redisConnection,
    RateLimitService,
    AuthorizationService,
    LearnerGateway,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RateLimitMiddleware).forRoutes({
      method: RequestMethod.ALL,
      path: "*",
    });
    consumer
      .apply(AuthorizationMiddleware)
      .exclude(
        {
          path: "/user/register",
          method: RequestMethod.ALL,
        },
        {
          path: "/user/login",
          method: RequestMethod.ALL,
        },
      )
      .forRoutes({
        method: RequestMethod.ALL,
        path: "*",
      });
  }
}
