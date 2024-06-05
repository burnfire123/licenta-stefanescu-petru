import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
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
import { RateLimitModule } from "./rate-limit/rate-limit.module";
import { RedisModule } from "./redis/redis.module";
import { RabbitmqModule } from "./rabbitmq/rabbitmq.module";
import { AuthorizationModule } from "./authorization/authorization.module";
import { TargetOccurrencesModule } from "./target-occurrences/target-occurrences.module";
import { UserRolesModule } from "./user-roles/user-roles.module";
import { ConfigurationModule } from "./configuration/configuration.module";
import { EventsModule } from "./events/events.module";
import { DatabaseModule } from './database/database.module';
import { TargetRelationsModule } from './target-relations/target-relations.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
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
    EventsModule,
    DatabaseModule,
    TargetRelationsModule,
    DashboardModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) { }
}
