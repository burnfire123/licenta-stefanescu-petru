import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import {
  ArticleService,
  EventEmittingArticleService,
} from "./old_files/article/article.service";
import { ArticleController } from "./old_files/article/article.controller";
import { rmqProvider } from "./providers/rmqprovider/rmqprovider";
import { CrawlerService } from "./old_files/crawler/crawler.service";
import { CrawlerController } from "./old_files/crawler/crawler.controller";
import { ContentFilterService } from "./old_files/content-filter/content-filter.service";
import { ContentFilterController } from "./old_files/content-filter/content-filter.controller";
import {
  EventEmittingLearnerService,
  LearnerService,
} from "./learner/learner.service";
import { LearnerController } from "./learner/learner.controller";
import { learnerEventEmitterProvider } from "./providers/learner-event-emitter/learner-event-emitter";
import { PermissionService } from "./old_files/permission/permission.service";
import { PermissionController } from "./old_files/permission/permission.controller";
import { PublicationService } from "./publication/publication.service";
import { PublicationController } from "./publication/publication.controller";
import { RejectedContentService } from "./rejected-content/rejected-content.service";
import { RejectedContentController } from "./rejected-content/rejected-content.controller";
import { RoleService } from "./old_files/role/role.service";
import { RoleController } from "./old_files/role/role.controller";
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
import { LearnerGateway } from "./learner/learner.gateway";
import { DBCommand } from "./cli/db.command";
import { CommandModule } from "nestjs-command";
import { RolePermissionService } from "./role-permission/role-permission.service";
import { commonModuleImports } from "./models/constants";
import { databaseConfig } from "src/configs/dev/database.config";
import { AuthorizationMiddleware } from "./authorization/authorization.middleware";
import { RolePermissionController } from "./role-permission/role-permission.controller";
import { ArticlesModule } from './articles/articles.module';
import { ContentFiltersModule } from './content-filters/content-filters.module';

@Module({
  imports: [
    ...commonModuleImports("./configs/dev/.env", databaseConfig),
    CommandModule,
    ArticlesModule,
    ContentFiltersModule,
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
    RolePermissionController,
  ],
  providers: [
    AppService,
    ArticleService,
    rmqProvider,
    CrawlerService,
    ContentFilterService,
    LearnerService,
    EventEmittingLearnerService,
    learnerEventEmitterProvider,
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
    DBCommand,
    RolePermissionService,
    EventEmittingArticleService,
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
      .forRoutes("*");
  }
}
