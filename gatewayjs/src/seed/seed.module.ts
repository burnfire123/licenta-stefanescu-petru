import { Module } from '@nestjs/common';
import { CrawlersModule } from '../crawlers/crawlers.module';
import { DatabaseModule } from '../database/database.module';
import { LearnersModule } from '../learners/learners.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { RolePermissionsModule } from '../role-permissions/role-permissions.module';
import { RolesModule } from '../roles/roles.module';
import { UserRolesModule } from '../user-roles/user-roles.module';
import { UsersModule } from '../users/users.module';
import { SeedService } from './seed/seed.service';

@Module({
  providers: [SeedService],
  imports: [
    CrawlersModule,
    PermissionsModule,
    RolesModule,
    UsersModule,
    RolePermissionsModule,
    LearnersModule,
    DatabaseModule,
    UserRolesModule,
  ]
})
export class SeedModule { }
