import { ConfigModule } from "@nestjs/config";
import {
  getModelToken,
  MongooseModule,
  MongooseModuleOptions,
} from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Article, ArticleSchema } from "./article";
import { Permission, PermissionSchema } from "./authorization/permission";
import { Role, RoleSchema } from "./authorization/role";
import { RolePermission, RolePermissionSchema } from "./authorization/rolepermission";
import { ContentFilterRule, ContentFilterRuleSchema } from "./contentfilter";
import { Crawler, CrawlerSchema } from "./crawler";
import { Learner, LearnerSchema } from "./learner";
import { Publication, PublicationSchema } from "./publication";
import { PublicationCrawler, PublicationCrawlerSchema } from "./publicationcrawler";
import { RejectedContent, RejectedContentSchema } from "./rejectedcontent";
import { Target, TargetSchema } from "./target";
import { TrainData, TrainDataSchema } from "./traindata";
import { User, UserSchema } from "./user";
import { UserRole, UserRoleSchema } from "./userrole";

export default {
  MAX_NAME_LENGTH: 50,
  MIN_USERNAME_LENGTH: 8,
  MIN_PASSWORD_LENGTH: 8,
};

export const testEnvFilePath = "../configs/test/test.env";

export const commonModuleImports = (
  envFilePath: string,
  databaseConfig: MongooseModuleOptions,
) => [
  ConfigModule.forRoot({
    isGlobal: true,
    envFilePath,
    load: [
      () => ({
        REDIS_URL: "redis://default:redis@localhost:6379/0",
        RMQ_URL: "amqp://guest:guest@localhost:5672/",
      }),
    ],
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
            {
              path: "trainingData",
            },
          ]);
        });
        schema.pre("find", async function () {
          this.populate([
            {
              path: "publication",
            }
          ]);
        });
        schema.post("save", async function () {
          await this.$model(Publication.name).updateOne(
            {
              _id: this.publication.id,
            },
            {
              $addToSet: {
                articles: this._id,
              },
            },
          );
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await this.$model(Publication.name).updateMany(
              {
                _id: this.publication.id,
              },
              {
                $pull: {
                  articles: this._id,
                },
              },
            );
          },
        );
        return schema;
      },
    },
    {
      name: PublicationCrawler.name,
      useFactory: () => {
        const schema = PublicationCrawlerSchema;
        schema.index(
          {
            crawler: 1,
            publication: 1,
          },
          {
            unique: true,
          },
        );
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await this.$model(Crawler.name).updateMany(
              {},
              {
                $pull: {
                  publicationCrawlers: this._id,
                },
              },
            );
            await this.$model(Publication.name).updateMany(
              {
                publicationCrawler: this._id,
              },
              {
                $set: {
                  publicationCrawler: null,
                },
              },
            );
          },
        );
        return schema;
      },
    },
    {
      name: Publication.name,
      useFactory: (publicationCrawlerModel: Model<PublicationCrawler>) => {
        const schema = PublicationSchema;
        schema.virtual("crawler");
        schema.pre("find", async function () {
          this.populate([
            {
              path: "publicationCrawler",
              justOne: true,
              populate: {
                path: "crawler",
              },
            },
          ]);
        });
        schema.pre("findOne", async function () {
          this.populate([
            {
              path: "publicationCrawler",
              justOne: true,
              populate: {
                path: "crawler",
              },
            },
            {
              path: "articles",
            },
          ]);
        });
        schema.post("save", async function () {
          const publicationCrawler = await publicationCrawlerModel.create({
            publication: this,
            crawler: this.crawler,
          });
          await this.$model(Crawler.name).updateOne(
            {
              _id: this.crawler.id,
            },
            {
              $addToSet: {
                publicationCrawlers: publicationCrawler,
              },
            },
          );
          await this.updateOne({
            publicationCrawler,
          });
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            const result = await publicationCrawlerModel.findOne({
              publication: this._id,
            });
            await result.deleteOne();
          },
        );
        return schema;
      },
      inject: [getModelToken(PublicationCrawler.name)],
    },
    {
      name: Crawler.name,
      useFactory: (
        userModel: Model<User>,
        publicationCrawlerModel: Model<PublicationCrawler>,
      ) => {
        const schema = CrawlerSchema;
        schema.virtual("publications");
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
        schema.pre("findOne", async function () {
          this.populate([
            {
              path: "user",
            },
            {
              path: "publicationCrawlers",
              populate: {
                path: "publication",
              },
            },
          ]);
        });
        schema.pre("find", async function () {
          this.populate([
            {
              path: "user",
              select: ["firstName", "lastName", "username", "_id"],
            },
          ]);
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
            await publicationCrawlerModel.deleteMany({
              crawler: this._id,
            });
          },
        );
        return schema;
      },
      inject: [
        getModelToken(User.name),
        getModelToken(PublicationCrawler.name),
      ],
    },
    {
      name: User.name,
      useFactory: () => {
        const schema = UserSchema;
        schema.index(
          {
            username: -1,
          },
          {
            unique: true,
          },
        );
        schema.pre("findOne", async function () {
          this.populate({
            path: "roleAssignments",
            populate: [
              {
                path: "role",
              },
            ],
          });
        });
        return schema;
      },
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
        schema.pre("findOne", async function () {
          this.populate(["user"]);
        });
        schema.pre("find", async function () {
          this.populate([
            {
              path: "user",
              select: ["firstName", "lastName", "username", "_id"],
            },
          ]);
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
          await this.$model(User.name).updateOne(
            {
              _id: this.user,
            },
            {
              $addToSet: {
                roleAssignments: this,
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
            await this.$model(User.name).updateOne(
              {
                _id: this.user,
              },
              {
                $pull: {
                  roleAssignments: this.id,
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
      useFactory: () => {
        const schema = PermissionSchema;
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            await this.$model(RolePermission.name).deleteMany({
              permission: this._id,
            });
          },
        );
        return schema;
      },
    },
    {
      name: Role.name,
      useFactory: () => {
        const schema = RoleSchema;
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            await this.$model(RolePermission.name).deleteMany({
              role: this._id,
            });
            await this.$model(UserRole.name).deleteMany({
              role: this._id,
            });
          },
        );
        return schema;
      },
    },
    {
      name: Target.name,
      useFactory: () => {
        const schema = TargetSchema;
        schema.pre("save", async function () {
          for (const relation of this.relations) {
            await this.$model(Target.name).updateOne(
              {
                _id: relation.otherId,
              },
              {
                $addToSet: {
                  relations: {
                    active: true,
                    kind: relation.kind === "parent" ? "child" : "parent",
                    otherId: this.id,
                    data: relation.data,
                  },
                },
              },
            );
          }
        });
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            for (const relation of this.relations) {
              await this.$model(Target.name).updateOne(
                {
                  _id: relation.otherId,
                },
                {
                  $pull: {
                    relations: {
                      otherId: this._id,
                    },
                  },
                },
              );
            }
          },
        );
        return schema;
      },
    },
    {
      name: TrainData.name,
      useFactory: () => {
        const schema = TrainDataSchema;
        schema.post("save", async function () {
          await this.$model(Article.name).updateOne(
            {
              _id: this.sourceArticle.id,
            },
            {
              $addToSet: {
                trainingData: this,
              },
            },
          );
        });
        schema.pre("findOne", async function () {
          this.populate(["sourceArticle"]);
        });
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            await this.$model(Article.name).updateOne(
              {
                _id: this.sourceArticle.id,
              },
              {
                $pull: {
                  trainingData: this._id,
                },
              },
            );
          },
        );
        return schema;
      },
    },
    {
      name: RolePermission.name,
      useFactory: () => RolePermissionSchema,
    },
  ]),
  MongooseModule.forRoot(databaseConfig.uri),
];
