import { Connection, Document, FilterQuery, Model } from "mongoose";
import PasswordUtils from "../../operations/User/PasswordUtils";
import { faker } from "@faker-js/faker";
import { NotFoundException } from "@nestjs/common";
import { Role, RoleDocument } from "../../models/authorization/role";
import { Publication, PublicationDocument } from "../../models/publication";
import { Crawler, CrawlerDocument } from "../../models/crawler";
import { Learner, LearnerDocument } from "../../models/learner";
import { User, UserDocument } from "../../models/user";
import { UserStatus } from "../../models/user/UserStatus";
import { Permission, PermissionDocument } from "../../models/authorization/permission";
import { RolePermission, RolePermissionDocument } from "../../models/authorization/rolepermission";
import { UserRole, UserRoleDocument } from "../../models/userrole";
import { Article, ArticleDocument } from "../../models/article";
import { TrainData, TrainDataDocument } from "../../models/traindata";
import { Target, TargetDocument } from "../../models/target";
import { RejectedContent, RejectedContentDocument } from "../../models/rejectedcontent";
import { ContentFilterRule, ContentFilterRuleDocument, ContentFilterRuleMatchAction, ContentFilterRuleType } from "../../models/contentfilter";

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
  return model.findById<T>(id);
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
  return model.find<T>({});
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
  model: Model<RoleDocument>,
  args: FilterQuery<RoleDocument>,
): Promise<RoleDocument> {
  const { name } = args;
  const result = await findOne<RoleDocument>(model, args);
  if (!result) {
    throw new Error(
      `Role having name ${name} not found. Make sure you spelled it correctly and you have run the seed script on the test DB`,
    );
  }
  return result;
}

export async function mockPublication(
  connection: Connection,
  data?: Partial<PublicationDocument>,
  crawlerData?: Partial<CrawlerDocument>,
) {
  const crawler = data?.crawler || (await mockCrawler(connection, crawlerData));
  return insertData<PublicationDocument>(connection.models[Publication.name], {
    name: "Publication",
    url: "http://www.url.com",
    crawler,
    ...data,
  });
}

export async function mockLearner(
  connection: Connection,
  data?: Partial<LearnerDocument>,
  userData?: Partial<UserDocument>,
) {
  const user = data?.user || (await mockUser(connection, userData));
  return insertData<LearnerDocument>(
    connection.models[Learner.name],
      {
        active: true,
        configs: [],
        user,
        ...data,
      },
  );
}

export async function mockUser(connection: Connection, data?: Partial<User>) {
  const passwordUtils = new PasswordUtils();
  return insertData<UserDocument>(connection.models[User.name], {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    username: faker.internet.userName(),
    status: UserStatus.active,
    passwords: [
      {
        active: true,
        token: passwordUtils.generateToken(),
        value: passwordUtils.generatePasswordHash(faker.internet.password()),
      },
    ],
    ...data,
  });
}

export async function mockRole(connection: Connection, data?: Partial<Role>) {
  return insertData<RoleDocument>(connection.models[Role.name], {
    active: true,
    name: "Role name",
    ...data,
  });
}

export async function mockPermission(
  connection: Connection,
  data?: Partial<PermissionDocument>,
) {
  return insertData<PermissionDocument>(connection.models[Permission.name], {
    active: true,
    name: "permission.name",
    ...data,
  });
}

export async function mockRolePermission(
  connection: Connection,
  data?: Partial<RolePermissionDocument>,
  roleData?: Partial<Role>,
  permissionData?: Partial<Permission>,
) {
  const role = data?.role || (await mockRole(connection, roleData));
  const permission =
    data?.permission || (await mockPermission(connection, permissionData));
  return insertData<RolePermissionDocument>(connection.models[RolePermission.name], {
    active: true,
    role,
    permission,
  });
}

export async function mockUserRole(
  connection: Connection,
  data?: Partial<UserRoleDocument>,
  roleData?: Partial<Role>,
) {
  const role = data?.role || (await mockRole(connection, roleData));
  const user = data?.user || (await mockUser(connection));
  return insertData<UserRoleDocument>(connection.models[UserRole.name], {
    active: true,
    role,
    user,
    ...data,
  });
}

export async function mockCrawler(
  connection: Connection,
  data?: Partial<CrawlerDocument>,
  userData?: Partial<User>,
) {
  const user = await mockUser(connection, userData);
  return insertData<CrawlerDocument>(connection.models[Crawler.name], {
    active: true,
    configs: [],
    publicationCrawlers: [],
    type: "manual",
    user,
    ...data,
  });
}

export async function mockArticle(
  connection: Connection,
  data?: Partial<ArticleDocument>,
  publicationData?: Partial<PublicationDocument>,
  crawlerData?: Partial<CrawlerDocument>,
) {
  const publication = await mockPublication(
    connection,
    publicationData,
    crawlerData,
  );
  return insertData<ArticleDocument>(connection.models[Article.name], {
    name: "Article",
    content: ["Sentence that comes from an article"],
    url: "http://www.url.com",
    occurrences: [],
    rejectedContent: [],
    trainingData: [],
    publication,
    ...data,
  });
}

export async function mockTrainData(
  connection: Connection,
  data?: Partial<TrainDataDocument>,
) {
  const paragraph = faker.lorem.paragraph();
  const sourceArticle =
    data?.sourceArticle ||
    (await mockArticle(connection, {
      content: [paragraph],
    }));
  return insertData<TrainDataDocument>(connection.models[TrainData.name], {
    paragraph,
    sourceArticle,
    labels: {
      happy: 1,
      angry: -1,
      confused: 1,
    },
    ...data,
  });
}

export async function mockTarget(connection, data?: Partial<TargetDocument>) {
  return insertData<TargetDocument>(connection.models[Target.name], {
    name: faker.person.fullName(),
    type: "politician",
    data: {
      birthYear: faker.date.anytime().getFullYear(),
    },
    aliases: [faker.person.jobTitle(), faker.person.middleName()],
    occurrences: [],
    relations: [],
    ...data,
  });
}

export async function mockRejectedContent(
  connection: Connection,
  data?: Partial<RejectedContentDocument>,
  articleData?: Partial<Article>,
  rejectionRuleData?: Partial<ContentFilterRuleDocument>,
) {
  const article = data?.article || (await mockArticle(connection, articleData));
  const rejectionRule =
    data?.rejectionRule ||
    (await mockContentFilter(connection, rejectionRuleData));
  return insertData<RejectedContentDocument>(
    connection.models[RejectedContent.name],
    {
      content: faker.lorem.sentence(),
      article,
      rejectionRule,
      ...data,
    },
  );
}

export async function mockContentFilter(
  connection: Connection,
  data?: Partial<ContentFilterRuleDocument>,
) {
  return insertData<ContentFilterRuleDocument>(
    connection.models[ContentFilterRule.name],
    {
      name: "Mock content filter",
      value: "Mock value",
      type: ContentFilterRuleType.exact,
      matchAction: ContentFilterRuleMatchAction.delete,
      ...data,
    },
  );
}

export async function expectControllerToNotFindById(controller, id) {
  return expect(controller.findById(id)).rejects.toThrow(NotFoundException);
}
export async function expectControllerToNotFindRandomId(controller) {
  return expectControllerToNotFindById(
    controller,
    faker.database.mongodbObjectId(),
  );
}

export async function expectControllerToNotDeleteById(controller, id) {
  return expect(controller.delete(id)).rejects.toThrow(NotFoundException);
}

export async function expectControllerToNotDeleteByRandomId(controller) {
  return expectControllerToNotDeleteById(
    controller,
    faker.database.mongodbObjectId(),
  );
}

export async function expectControllerToNotFindAnyElements(controller) {
  return expect(controller.getAll()).resolves.toHaveLength(0);
}
