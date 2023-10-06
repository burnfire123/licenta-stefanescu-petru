import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose, {
  connect,
  Connection,
  Document,
  FilterQuery,
  Model,
  Schema,
} from "mongoose";
import { ContentFilterRule, ContentFilterRuleSchema, RejectedContent, RejectedContentSchema } from "src/src/models/ContentFilter";
import { Article, ArticleSchema } from "../../models/Article";
import { Role, RoleSchema } from "../../models/Authorization";
import { Crawler, CrawlerSchema } from "../../models/Crawler";
import { Learner, LearnerSchema } from "../../models/Learner";
import { Publication, PublicationSchema } from "../../models/Publication";
import { Target } from "../../models/Target";
import { TrainData } from "../../models/TrainData";
import { User, UserStatus, UserRole, UserSchema, UserRoleSchema } from "../../models/User";

export const randomValidMongoId = "5ce819935e539c343f141ece";

export async function cleanCollection(model: Model<any>) {
  return model.deleteMany();
}

export async function cleanCollections(models: Model<any>[]) {
  return Promise.all(models.map((model) => cleanCollection(model)));
}

export async function insertData<T extends Document>(
  model: Model<T>,
  data: Partial<T>,
) {
  const { id } = await model.create(data);
  return model.findOne<T>({
    id,
  });
}

export async function updateData<T extends Document>(
  model: Model<T>,
  data: Partial<T>,
) {
  return model.findByIdAndUpdate(data.id, {
    $set: data,
  });
}

export async function getAll<T extends Document>(model: Model<T>) {
  return model.find<T>({}).exec();
}

export async function findOneById<T extends Document>(
  model: Model<T>,
  id: string,
) {
  return model.findById<T>(id);
}

export async function findOne<T extends Document>(
  model: Model<T>,
  filter: FilterQuery<T>,
): Promise<T> {
  return model.findOne(filter);
}

export async function findRole(
  model: Model<Role>,
  args: FilterQuery<Role>,
): Promise<Role> {
  const { name } = args;
  const result = await findOne<Role>(model, args);
  if (!result) {
    throw new Error(
      `Role having name ${name} not found. Make sure you spelled it correctly and you have run the seed script on the test DB`,
    );
  }
  return result;
}

export async function mockPublication(
  model: Model<Publication>,
  data?: Partial<Publication>,
) {
  return insertData<Publication>(
    model,
    Object.assign(
      {
        name: "Publication",
        url: "http://www.url.com",
      },
      data,
    ),
  );
}

export async function mockLearner(
  model: Model<Learner>,
  data?: Partial<Learner>,
) {
  return insertData<Learner>(
    model,
    Object.assign(
      {
        active: true,
        configs: [],
        userId: null,
      },
      data,
    ),
  );
}

export async function mockUser(model: Model<User>, data?: Partial<User>) {
  return insertData<User>(model, {
    firstName: "Normal",
    lastName: "User",
    username: "normaluser",
    status: UserStatus.active,
    passwords: [],
    ...data,
  });
}

export async function mockUserRole(
  model: Model<UserRole>,
  data?: Partial<UserRole>,
) {
  return insertData<UserRole>(model, {
    active: true,
    roleId: "5ce819935e539c343f141ece",
    userId: "5ce819935e539c343f141ece",
    ...data,
  });
}

export async function mockCrawler(
  model: Model<Crawler>,
  data?: Partial<Crawler>,
) {
  return insertData<Crawler>(model, {
    active: true,
    configs: [],
    publications: [],
    type: "manual",
    ...data,
  });
}

export async function mockArticle(
  model: Model<Article>,
  data?: Partial<Article>,
) {
  return insertData<Article>(model, {
    name: "Article",
    content: ["Sentence that comes from an article"],
    url: "http://www.url.com",
    occurrences: [],
    rejectedContent: [],
    trainingData: [],
    ...data,
  });
}

export async function mockTrainData(
  model: Model<TrainData>,
  data?: Partial<TrainData>,
) {
  return insertData<TrainData>(model, {
    paragraph: "Sentence that comes from an article",
    labels: [
      {
        name: "Happy",
        value: 1,
      },
      {
        name: "Angry",
        value: -1,
      },
      {
        name: "Confused",
        value: 1,
      },
    ],
    ...data,
  });
}

export async function mockTarget(model: Model<Target>, data?: Partial<Target>) {
  return insertData<Target>(model, {
    name: "Politician name",
    type: "politician",
    data: {
      birthYear: 1999,
    },
    aliases: ["Politician", "Nickname"],
    occurrences: [],
    relations: [],
    ...data,
  });
}

export function failTest(should: boolean = true, reason?: Error) {
  throw new Error(
    `Should${!should ? "n't" : ""} fail!${
      reason ? " Reason: " + JSON.stringify(reason) : ""
    }`,
  );
}

export async function initTestEnv(): Promise<{
  models: { [key: string]: Model<any> };
  connection: Connection;
}> {
  const models = {};
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  const connection = (await connect(uri)).connection;
  const entitiesAndSchemas: [string, Schema][] = [
    [Article.name, ArticleSchema],
    [Crawler.name, CrawlerSchema],
    [Publication.name, PublicationSchema],
    [RejectedContent.name, RejectedContentSchema],
    [ContentFilterRule.name, ContentFilterRuleSchema],
    [User.name, UserSchema],
    [UserRole.name, UserRoleSchema],
    [Learner.name, LearnerSchema],
    [Role.name, RoleSchema],
  ];
  for (const [entityName, schema] of entitiesAndSchemas) {
    models[entityName] = connection.model(entityName, schema);
  }
  return {
    models,
    connection,
  };
}
