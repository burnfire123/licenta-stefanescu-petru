import { Connection, Model } from "mongoose";
import { faker } from "@faker-js/faker";
import { NotFoundException } from "@nestjs/common";
import { ICreateRepository } from "../../generics/repositories/interfaces/createrepository.interface";
import { Entity } from "../../generics/domain/entity.interface";
import { IUpdateRepository } from "../../generics/repositories/interfaces/updaterepository.interface";
import { IGetAllRepository } from "../../generics/repositories/interfaces/getallrepository.interface";
import { IFindByIdRepository } from "../../generics/repositories/interfaces/findbyidrepository.interface";
import { CreatePublicationDto } from "../../publications/dto/create-publication.dto";
import { CreateCrawlerDto } from "../../crawlers/dto/create-crawler.dto";
import { Publication } from "../../publications/entities/publication.entity";
import { PublicationRepository } from "../../publications/repositories/publication.repository";
import { Learner } from "../../learners/entities/learner.entity";
import { User } from "../../users/entities/user.entity";
import { CreateLearnerDto } from "../../learners/dto/create-learner.dto";
import { LearnerRepository } from "../../learners/repositories/learner.repository";
import { UserRepository } from "../../users/repositories/user.repository";
import { Role } from "../../roles/entities/role.entity";
import { CreateRoleDto } from "../../roles/dto/create-role.dto";
import { RoleRepository } from "../../roles/repositories/role.repository";
import { Permission } from "../../permissions/entities/permission.entity";
import { CreatePermissionDto } from "../../permissions/dto/create-permission.dto";
import { PermissionRepository } from "../../permissions/repositories/permission.repository";
import { RolePermission } from "../../role-permissions/entities/role-permission.entity";
import { RegisterUserDto } from "../../users/dto/register-user";
import { CreateRolePermissionDto } from "../../role-permissions/dto/create-role-permission.dto";
import { RolePermissionRepository } from "../../role-permissions/repositories/role-permission.repository";
import { CreateUserRoleDto } from "../../user-roles/dto/create-user-role.dto";
import { UserRole } from "../../user-roles/entities/user-role.entity";
import { UserRoleRepository } from "../../user-roles/repositories/user-role.repository";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { CrawlerRepository } from "../../crawlers/repositories/crawler.repository";
import { CreateArticleDto } from "../../articles/dto/create-article.dto";
import { Article } from "../../articles/entities/article.entity";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { CreateTrainDataDto } from "../../train-datas/dto/create-train-data.dto";
import { TrainData } from "../../train-datas/entities/train-data.entity";
import { TrainDataRepository } from "../../train-datas/repositories/train-data.repository";
import { CreateTargetDto } from "../../targets/dto/create-target.dto";
import { Target } from "../../targets/entities/target.entity";
import { TargetRepository } from "../../targets/repositories/target.repository";
import { CreateRejectedContentDto } from "../../rejected-contents/dto/create-rejected-content.dto";
import { CreateContentFilterDto } from "../../content-filters/dto/create-content-filter.dto";
import { RejectedContent } from "../../rejected-contents/entities/rejected-content.entity";
import { RejectedContentRepository } from "../../rejected-contents/repositories/rejected-content.repository";
import { ContentFilter } from "../../content-filters/entities/content-filter.entity";
import { ContentFilterRepository } from "../../content-filters/repositories/content-filter.repository";
import { ContentFilterType } from "../../content-filters/entities/content-filter-type.entity";
import { ContentFilterMatchAction } from "../../content-filters/entities/content-filter-match-action.entity";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";

export async function cleanCollection(model: Model<any>) {
	return model.deleteMany();
}

export async function cleanCollections(models: Model<any>[]) {
	return Promise.all(models.map((model) => cleanCollection(model)));
}

export async function insertData<TEntity extends Entity, TCreateEntityDto>(
	repository: ICreateRepository<TCreateEntityDto, TEntity>,
	data: TCreateEntityDto,
) {
	return repository.create(data);
}

export async function updateData<TEntity extends Entity, TUpdateEntityDto>(
	repository: IUpdateRepository<TUpdateEntityDto, TEntity>,
	data: TUpdateEntityDto & { id: string },
) {
	return repository.update(data.id, data);
}

export async function getAll<TEntity extends Entity>(repository: IGetAllRepository<TEntity>) {
	return repository.getAll();
}

export async function findOneById<TEntity extends Entity>(
	repository: IFindByIdRepository<TEntity>,
	id: string,
) {
	return repository.findById(id);
}

export async function mockPublication(
	connection: Connection,
	data?: CreatePublicationDto,
	crawlerData?: WithCurrentUser<CreateCrawlerDto>,
) {
	const crawler = data?.crawlerId || (await mockCrawler(connection, crawlerData)).id;
	return insertData<Publication, CreatePublicationDto>(new PublicationRepository(connection.models[Publication.name]), {
		name: "Publication",
		url: "http://www.url.com",
		crawlerId: crawler,
		...data,
	});
}

export async function mockLearner(
	connection: Connection,
	data?: CreateLearnerDto,
	userData?: RegisterUserDto,
) {
	const user = data?.userId || (await mockUser(connection, userData)).id;
	return insertData<Learner, CreateLearnerDto>(new LearnerRepository(connection.models[Learner.name]), {
		active: true,
		configs: [],
		userId: user,
		...data,
	});
}

export async function mockUser(connection: Connection, data?: Partial<RegisterUserDto>) {
	const userRepository = new UserRepository(connection.models[User.name]);
	return userRepository.create({
		firstName: faker.person.firstName(),
		lastName: faker.person.lastName(),
		username: faker.internet.userName(),
		password: faker.internet.password(),
		roleId: faker.database.mongodbObjectId(),
		...data
	});
}

export async function mockRole(connection: Connection, data?: CreateRoleDto) {
	return insertData<Role, CreateRoleDto>(new RoleRepository(connection.models[Role.name]), {
		active: true,
		name: "Role name",
		...data,
	});
}

export async function mockPermission(
	connection: Connection,
	data?: CreatePermissionDto,
) {
	return insertData<Permission, CreatePermissionDto>(new PermissionRepository(connection.models[Permission.name]), {
		active: true,
		name: "permission.name",
		...data,
	});
}

export async function mockRolePermission(
	connection: Connection,
	data?: CreateRolePermissionDto,
	roleData?: CreateRoleDto,
	permissionData?: CreatePermissionDto,
) {
	const role = data?.roleId || (await mockRole(connection, roleData)).id;
	const permission =
		data?.permissionId || (await mockPermission(connection, permissionData)).id;
	return insertData<RolePermission, CreateRolePermissionDto>(
		new RolePermissionRepository(connection.models[RolePermission.name]),
		{
			active: true,
			roleId: role,
			permissionId: permission,
		},
	);
}

export async function mockUserRole(
	connection: Connection,
	data?: CreateUserRoleDto,
	roleData?: CreateRoleDto,
) {
	const role = data?.roleId || (await mockRole(connection, roleData)).id;
	const user = data?.userId || (await mockUser(connection)).id;
	return insertData<UserRole, CreateUserRoleDto>(new UserRoleRepository(connection.models[UserRole.name]), {
		active: true,
		roleId: role,
		userId: user,
		...data,
	});
}

export async function mockCrawler(
	connection: Connection,
	data?: CreateCrawlerDto,
	userData?: Partial<RegisterUserDto>,
) {
	const user = await mockUser(connection, userData);
	return insertData<Crawler, WithCurrentUser<CreateCrawlerDto>>(new CrawlerRepository(connection.models[Crawler.name]), {
		active: true,
		configs: [],
		type: "manual",
		currentUser: user,
		...data,
	});
}

export async function mockArticle(
	connection: Connection,
	data?: CreateArticleDto,
	publicationData?: CreatePublicationDto,
	crawlerData?: WithCurrentUser<CreateCrawlerDto>,
) {
	const publication = data?.publicationId || (await mockPublication(
		connection,
		publicationData,
		crawlerData,
	)).id;
	return insertData<Article, CreateArticleDto>(new ArticlesRepository(connection.models[Article.name]), {
		name: "Article",
		content: ["Sentence that comes from an article"],
		url: "http://www.url.com",
		publicationId: publication,
		...data,
	});
}

export async function mockTrainData(
	connection: Connection,
	data?: CreateTrainDataDto,
) {
	const paragraph = faker.lorem.paragraph();
	const sourceArticle =
		data?.articleId ||
		(await mockArticle(connection, {
			content: [paragraph],
			name: faker.lorem.words(),
			url: faker.internet.url(),
			publicationId: faker.database.mongodbObjectId()
		})).id;
	return insertData<TrainData, CreateTrainDataDto>(new TrainDataRepository(connection.models[TrainData.name]), {
		paragraph,
		articleId: sourceArticle,
		labels: {
			happy: 1,
			angry: -1,
			confused: 1,
		},
		...data,
	});
}

export async function mockTarget(connection, data?: CreateTargetDto) {
	return insertData<Target, CreateTargetDto>(new TargetRepository(connection.models[Target.name]), {
		name: faker.person.fullName(),
		type: "politician",
		data: {
			birthYear: faker.date.anytime().getFullYear(),
		},
		aliases: [faker.person.jobTitle(), faker.person.middleName()],
		relations: [],
		...data,
	});
}

export async function mockRejectedContent(
	connection: Connection,
	data?: CreateRejectedContentDto,
	articleData?: CreateArticleDto,
	rejectionRuleData?: CreateContentFilterDto,
) {
	const article = data?.articleId || (await mockArticle(connection, articleData)).id;
	const rejectionRule =
		data?.rejectionRuleId ||
		(await mockContentFilter(connection, rejectionRuleData)).id;
	return insertData<RejectedContent, CreateRejectedContentDto>(
		new RejectedContentRepository(connection.models[RejectedContent.name]),
		{
			content: faker.lorem.sentence(),
			articleId: article,
			rejectionRuleId: rejectionRule,
			...data,
		},
	);
}

export async function mockContentFilter(
	connection: Connection,
	data?: CreateContentFilterDto,
) {
	return insertData<ContentFilter, CreateContentFilterDto>(
		new ContentFilterRepository(connection.models[ContentFilter.name]),
		{
			name: "Mock content filter",
			value: "Mock value",
			type: ContentFilterType.exact,
			matchAction: ContentFilterMatchAction.delete,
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
