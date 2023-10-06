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
import { MongooseModule } from "@nestjs/mongoose";
import { databaseConfig } from "src/database.config";
import { Article, ArticleSchema } from "./models/Article";
import { Publication, PublicationSchema } from "./models/Publication";
import { Crawler, CrawlerSchema } from "./models/Crawler";
import {
  ContentFilterRule,
  ContentFilterRuleSchema,
  RejectedContent,
  RejectedContentSchema,
} from "./models/ContentFilter";
import { User, UserRole, UserRoleSchema, UserSchema } from "./models/User";
import { Learner, LearnerSchema } from "./models/Learner";
import {
  Permission,
  PermissionSchema,
  Role,
  RolePermission,
  RolePermissionSchema,
  RoleSchema,
} from "./models/Authorization";
import { Target, TargetSchema } from "./models/Target";
import { TrainData, TrainDataSchema } from "./models/TrainData";
import { DBCommand } from "./cli/db.command";
import { CommandModule } from "nestjs-command";
import { RolePermissionService } from "./role-permission/role-permission.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forFeature([
      {
        name: Article.name,
        schema: ArticleSchema,
      },
      {
        name: Publication.name,
        schema: PublicationSchema,
      },
      {
        name: Crawler.name,
        schema: CrawlerSchema,
      },
      {
        name: RejectedContent.name,
        schema: RejectedContentSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: ContentFilterRule.name,
        schema: ContentFilterRuleSchema,
      },
      {
        name: Learner.name,
        schema: LearnerSchema,
      },
      {
        name: UserRole.name,
        schema: UserRoleSchema,
      },
      {
        name: Permission.name,
        schema: PermissionSchema,
      },
      {
        name: Role.name,
        schema: RoleSchema,
      },
      {
        name: Target.name,
        schema: TargetSchema,
      },
      {
        name: TrainData.name,
        schema: TrainDataSchema,
      },
      {
        name: RolePermission.name,
        schema: RolePermissionSchema,
      },
    ]),
    MongooseModule.forRoot(databaseConfig.uri),
    CommandModule,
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
    DBCommand,
    RolePermissionService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RateLimitMiddleware).forRoutes({
      method: RequestMethod.ALL,
      path: "*",
    });
    consumer.apply(AuthorizationMiddleware).exclude(
      {
        path: "/user/register",
        method: RequestMethod.ALL,
      },
      {
        path: "/user/login",
        method: RequestMethod.ALL,
      },
    );
  }
}
