import { Db, WithId, ObjectId, Filter } from "mongodb";
import { Article } from "../../models/Article";
import { Role } from "../../models/Authorization";
import { BasicEntity } from "../../models/BasicEntity";
import { Crawler } from "../../models/Crawler";
import { EntityName } from "../../models/EntityName";
import { Learner } from "../../models/Learner";
import { Publication } from "../../models/Publication";
import { Target } from "../../models/Target";
import { TrainData } from "../../models/TrainData";
import { User, UserStatus, UserRole } from "../../models/User";

export const randomValidMongoId = "5ce819935e539c343f141ece";

export async function cleanCollection(db: Db, collectionName: EntityName) {
  return db.collection(collectionName).deleteMany();
}

export async function cleanCollections(db: Db, collections: EntityName[]) {
  return Promise.all(
    collections.map((collection) => cleanCollection(db, collection)),
  );
}

export async function insertData<T extends BasicEntity>(
  db: Db,
  collectionName: EntityName,
  data: T,
) {
  const { insertedId } = await db.collection(collectionName).insertOne(data);
  return db.collection(collectionName).findOne<WithId<T>>({
    _id: insertedId,
  });
}

export async function updateData<T extends BasicEntity>(
  db: Db,
  collectionName: EntityName,
  data: WithId<Partial<T>>,
) {
  return db.collection(collectionName).updateOne(
    {
      _id: data._id,
    },
    {
      $set: data,
    },
  );
}

export async function getAll<T extends BasicEntity>(
  db: Db,
  collectionName: EntityName,
) {
  return db.collection<T>(collectionName).find<T>({}).toArray();
}

export async function findOneById<T extends BasicEntity>(
  db: Db,
  collectionName: EntityName,
  id: ObjectId,
) {
  return db.collection(collectionName).findOne<T>({ _id: id });
}

export async function findOne<T extends BasicEntity>(
  db: Db,
  collectionName: EntityName,
  filter: Filter<T>,
): Promise<WithId<T>> {
  return db.collection<T>(collectionName).findOne(filter);
}

export async function findRole(
  db: Db,
  args: Partial<Role>,
): Promise<WithId<Role>> {
  const { name } = args;
  const result = await findOne<Role>(db, "role", args);
  if (!result) {
    throw new Error(
      `Role having name ${name} not found. Make sure you spelled it correctly and you have run the seed script on the test DB`,
    );
  }
  return result;
}

export async function mockPublication(
  dbConnection: Db,
  data?: Partial<Publication>,
) {
  return insertData<Publication>(dbConnection, "publication", {
    name: "Publication",
    url: "http://www.url.com",
    ...data,
  });
}

export async function mockLearner(dbConnection: Db, data?: Partial<Learner>) {
  return insertData<Learner>(dbConnection, "learner", {
    active: true,
    configs: [],
    userId: null,
    ...data,
  });
}

export async function mockUser(dbConnection: Db, data?: Partial<User>) {
  return insertData<User>(dbConnection, "user", {
    firstName: "Normal",
    lastName: "User",
    username: "normaluser",
    status: UserStatus.active,
    passwords: [],
    ...data,
  });
}

export async function mockUserRole(dbConnection: Db, data?: Partial<UserRole>) {
  return insertData<UserRole>(dbConnection, "userRole", {
    active: true,
    roleId: "5ce819935e539c343f141ece",
    userId: "5ce819935e539c343f141ece",
    ...data,
  });
}

export async function mockCrawler(dbConnection: Db, data?: Partial<Crawler>) {
  return insertData<Crawler>(dbConnection, "crawler", {
    active: true,
    configs: [],
    publications: [],
    type: "manual",
    ...data,
  });
}

export async function mockArticle(dbConnection: Db, data?: Partial<Article>) {
  return insertData<Article>(dbConnection, "article", {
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
  dbConnection: Db,
  data?: Partial<TrainData>,
) {
  return insertData<TrainData>(dbConnection, "trainData", {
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

export async function mockTarget(dbConnection: Db, data?: Partial<Target>) {
  return insertData<Target>(dbConnection, "target", {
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
