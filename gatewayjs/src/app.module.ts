import {
  MiddlewareConsumer,
  Module,
  NestModule,
} from "@nestjs/common";
import { AppService } from "./app.service";
import {
  ArticleService,
  EventEmittingArticleService,
} from "./old_files/article/article.service";
import { rmqProvider } from "./rabbitmq/rmqprovider";
import { CrawlerService } from "./old_files/crawler/crawler.service";
import { ContentFilterService } from "./old_files/content-filter/content-filter.service";
import { learnerEventEmitterProvider } from "./providers/learner-event-emitter/learner-event-emitter";
import { PermissionService } from "./old_files/permission/permission.service";
import { RoleService } from "./old_files/role/role.service";
import { DBCommand } from "./cli/db.command";
import { CommandModule } from "nestjs-command";
import { databaseConfig } from "src/configs/dev/database.config";
import { ArticlesModule } from "./articles/articles.module";
import { ContentFiltersModule } from "./content-filters/content-filters.module";
import { CrawlersModule } from "./crawlers/crawlers.module";
import { LearnersModule } from "./learners/learners.module";
import { PermissionsModule } from "./permissions/permissions.module";
import { PublicationsModule } from "./publications/publications.module";
import { RejectedContentsModule } from "./rejected-contents/rejected-contents.module";
import { RolesModule } from "./roles/roles.module";
import { RolePermissionsModule } from "./role-permissions/role-permissions.module";
import { TargetsModule } from "./targets/targets.module";
import { TrainDatasModule } from "./train-datas/train-datas.module";
import { UsersModule } from "./users/users.module";
import { RateLimitModule } from './rate-limit/rate-limit.module';
import { RedisModule } from './redis/redis.module';
import { RabbitmqModule } from './rabbitmq/rabbitmq.module';
import { AuthorizationModule } from './authorization/authorization.module';
import { TargetOccurrencesModule } from './target-occurrences/target-occurrences.module';
import { UserRolesModule } from './user-roles/user-roles.module';
import { ConfigurationModule } from './configuration/configuration.module';
import { MongooseModule } from "@nestjs/mongoose";

@Module({
  imports: [
    CommandModule,
    ArticlesModule,
    ContentFiltersModule,
    CrawlersModule,
    LearnersModule,
    PermissionsModule,
    PublicationsModule,
    RejectedContentsModule,
    RolesModule,
    RolePermissionsModule,
    TargetsModule,
    TrainDatasModule,
    UsersModule,
    RateLimitModule,
    RedisModule,
    RabbitmqModule,
    AuthorizationModule,
    TargetOccurrencesModule,
    UserRolesModule,
    ConfigurationModule,
    MongooseModule.forRoot(databaseConfig.uri),
  ],
  providers: [
    AppService,
    ArticleService,
    rmqProvider,
    CrawlerService,
    ContentFilterService,
    learnerEventEmitterProvider,
    PermissionService,
    RoleService,
    DBCommand,
    EventEmittingArticleService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {

  }
}
