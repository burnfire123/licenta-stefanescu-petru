import { ConfigModule } from "@nestjs/config";
import {
  getModelToken,
  MongooseModule,
  MongooseModuleOptions,
} from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Article, ArticleSchema } from "./Article";
import {
  Permission,
  PermissionSchema,
  Role,
  RoleSchema,
  RolePermission,
  RolePermissionSchema,
} from "./Authorization";
import {
  RejectedContent,
  RejectedContentSchema,
  ContentFilterRule,
  ContentFilterRuleSchema,
} from "./ContentFilter";
import { Crawler, CrawlerSchema } from "./Crawler";
import { Learner, LearnerSchema } from "./Learner";
import { Publication, PublicationSchema } from "./Publication";
import { Target, TargetSchema } from "./Target";
import { TrainData, TrainDataSchema } from "./TrainData";
import { User, UserSchema, UserRole, UserRoleSchema } from "./User";

export default {
  MAX_NAME_LENGTH: 50,
  MIN_USERNAME_LENGTH: 8,
  MIN_PASSWORD_LENGTH: 8,
};

export const testEnvFilePath = "test.env";

export const commonModuleImports = (
  envFilePath: string,
  databaseConfig: MongooseModuleOptions,
) => [
  ConfigModule.forRoot({
    isGlobal: true,
    envFilePath,
  }),
  MongooseModule.forFeatureAsync([
    {
      name: RejectedContent.name,
      useFactory: (
        contentFilterModel: Model<ContentFilterRule>,
        articleModel: Model<Article>,
      ) => {
        const schema = RejectedContentSchema;
        schema.post("save", async function () {
          return Promise.all([
            contentFilterModel.updateOne(
              {
                _id: this.rejectionRule.id,
              },
              {
                $addToSet: {
                  rejectedContent: this,
                },
              },
            ),
            articleModel.updateOne(
              {
                _id: this.article.id,
              },
              {
                $addToSet: {
                  rejectedContent: this,
                },
              },
            ),
          ]);
        });
        const findMiddleware = function () {
          this.populate([
            {
              path: "rejectionRule",
            },
            {
              path: "article",
            },
          ]);
        };
        schema.pre("find", findMiddleware);
        return schema;
      },
      inject: [
        getModelToken(ContentFilterRule.name),
        getModelToken(Article.name),
      ],
    },
    {
      name: Article.name,
      useFactory: () => {
        const schema = ArticleSchema;
        schema.pre("findOne", function () {
          this.populate([
            {
              path: "rejectedContent",
              populate: {
                path: "rejectionRule",
              },
            },
            {
              path: "publication",
            },
          ]);
        });
        return schema;
      },
    },
    {
      name: Publication.name,
      useFactory: () => PublicationSchema,
    },
    {
      name: Crawler.name,
      useFactory: (
        userModel: Model<User>,
        publicationModel: Model<Publication>,
      ) => {
        const schema = CrawlerSchema;
        schema.post("save", async function () {
          return userModel.updateOne(
            {
              _id: this.user.id,
            },
            {
              $addToSet: {
                crawlers: this,
              },
            },
          );
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await userModel.updateOne(
              {
                _id: this.user,
              },
              {
                $pull: {
                  crawlers: this.id,
                },
              },
            );
            await publicationModel.updateMany(
              {},
              {
                $set: {
                  crawler: null,
                },
              },
            );
          },
        );
        return schema;
      },
      inject: [getModelToken(User.name), getModelToken(Publication.name)],
    },
    {
      name: User.name,
      useFactory: () => UserSchema,
    },
    {
      name: ContentFilterRule.name,
      useFactory: () => {
        const schema = ContentFilterRuleSchema;
        schema.pre("findOne", function () {
          this.populate([
            {
              path: "rejectedContent",
              populate: {
                path: "article",
              },
            },
          ]);
        });
        return schema;
      },
    },
    {
      name: Learner.name,
      useFactory: (userModel: Model<User>) => {
        const schema = LearnerSchema;
        schema.post("save", async function () {
          await userModel.updateOne(
            {
              _id: this.user,
            },
            {
              $addToSet: {
                learners: this,
              },
            },
          );
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await userModel.updateOne(
              {
                _id: this.user,
              },
              {
                $pull: {
                  learners: this.id,
                },
              },
            );
          },
        );
        return schema;
      },
      inject: [getModelToken(User.name)],
    },
    {
      name: UserRole.name,
      useFactory: (roleModel: Model<Role>) => {
        const schema = UserRoleSchema;
        schema.post("save", async function () {
          await roleModel.updateOne(
            {
              _id: this.role,
            },
            {
              $addToSet: {
                users: this,
              },
            },
          );
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await roleModel.updateOne(
              {
                _id: this.role,
              },
              {
                $pull: {
                  users: this.id,
                },
              },
            );
          },
        );
        return schema;
      },
      inject: [getModelToken(Role.name)],
    },
    {
      name: Permission.name,
      useFactory: () => PermissionSchema,
    },
    {
      name: Role.name,
      useFactory: () => RoleSchema,
    },
    {
      name: Target.name,
      useFactory: () => TargetSchema,
    },
    {
      name: TrainData.name,
      useFactory: () => TrainDataSchema,
    },
    {
      name: RolePermission.name,
      useFactory: () => RolePermissionSchema,
    },
  ]),
  MongooseModule.forRoot(databaseConfig.uri),
];
