import { Channel } from "amqplib";
import { InvalidConfigError } from "./models/errors/InvalidConfigError";
import { acquireDbConnection, acquireRedisConnection, acquireRmqConnection, acquireWebSocketServer } from "./setup";
import { Db, MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import morgan from "morgan";
import { rateLimitMiddleware, authorizationMiddleware } from "./middlewares";
import { CustomHTTPError } from "./models/errors/CustomError";
import { ArticleService } from "./services/ArticleService";
import { AuthorizationService } from "./services/AuthorizationService";
import { ContentFilterService } from "./services/ContentFilterService";
import { CrawlerService } from "./services/CrawlerService";
import IRMQService from "./services/IRMQService";
import { PermissionService } from "./services/PermissionService";
import { PublicationService } from "./services/PublicationService";
import RateLimitingService from "./services/RateLimitingService";
import { RejectedContentService } from "./services/RejectedContentService";
import { RoleService } from "./services/RoleService";
import { UserService } from "./services/UserService";
import { EventEmittingTrainDataService, TrainDataService } from "./services/TrainDataService";
import TargetService, { EventEmittingTargetService } from "./services/TargetService";
import { EventEmittingLearnerService, LearnerService } from "./services/LearnerService";
import WSManger from "./WSManager";
import { EventEmitter } from "stream";
import moment from "moment";
let dbConnection: MongoClient;
let mongoDb: Db;
let rmqChannel: Channel;
let redisConnection;
dotenv.config();

function acquireServices(dbConnection: Db, redisConnection: unknown, learnerEventEmitter: EventEmitter) {
	return {
		publicationService: new PublicationService(dbConnection),
		articleService: new ArticleService(dbConnection),
		crawlerService: new CrawlerService(dbConnection),
		contentFilterService: new ContentFilterService(dbConnection),
		rejectedContentService: new RejectedContentService(dbConnection),
		userService: new UserService(dbConnection),
		permissionService: new PermissionService(dbConnection),
		roleService: new RoleService(dbConnection),
		trainDataService: new EventEmittingTrainDataService(new TrainDataService(dbConnection), learnerEventEmitter),
		authorizationService: new AuthorizationService(dbConnection),
		rateLimitingService: new RateLimitingService(redisConnection),
		targetService: new EventEmittingTargetService(new TargetService(dbConnection), learnerEventEmitter),
		learnerService: new EventEmittingLearnerService(new LearnerService(dbConnection), learnerEventEmitter)
	};
}

function acquireControllers({
	articleService,
	contentFilterService,
	crawlerService,
	learnerService,
	permissionService,
	publicationService,
	rejectedContentService,
	roleService,
	targetService,
	trainDataService,
	userService
}) {
	// return {
	// 	articleController: new ArticleController(articleService),
	// 	contentFilterController: new ContentFilterController(contentFilterService),
	// 	crawlerController: new CrawlerController(crawlerService),
	// 	learnerController: new LearnerController(learnerService),
	// 	permissionController: new PermissionController(permissionService),
	// 	publicationController: new PublicationController(publicationService),
	// 	rejectedContentController: new RejectedContentController(rejectedContentService),
	// 	roleController: new RoleController(roleService),
	// 	targetController: new TargetController(targetService),
	// 	trainDataController: new TrainDataController(trainDataService),
	// 	userController: new UserController(userService)
	// };
}

async function main() {
	if (
		!(["development", "production"].find((val) => val === process.env.NODE_ENV))
	) {
		throw new InvalidConfigError();
	}
	rmqChannel = await acquireRmqConnection();
	dbConnection = await acquireDbConnection();
	mongoDb = dbConnection.db(process.env.MONGO_DB);
	redisConnection = await acquireRedisConnection();
	const learnerEventEmitter = new EventEmitter();
	learnerEventEmitter.on("target.create", (...args) => {
		console.log(JSON.stringify(args));
	});
	learnerEventEmitter.on("target.delete", (...args) => {
		console.log(JSON.stringify(args));
	});
	// SERVICES
	const services = acquireServices(mongoDb, redisConnection, learnerEventEmitter);
	// CONTROLLERS
	const controllers = acquireControllers(services);
	const start = moment();
	const wsManager = new WSManger(services.trainDataService, services.targetService, services.learnerService);
	await acquireWebSocketServer(wsManager);
	await services.authorizationService.init();
	const rmqServices: IRMQService[] = [services.articleService];
	rmqServices.forEach((service) => service.mapRMQMethods(rmqChannel));
	// const expressApp = express();
	// expressApp.use(express.json());
	// expressApp.use(morgan("combined"));
	// expressApp.use(rateLimitMiddleware(services.rateLimitingService));
	// expressApp.use(authorizationMiddleware(services.authorizationService, services.userService));
	// expressApp.use(function (err, _req, res, next) {
	// 	if (!err) {
	// 		return next();
	// 	}
	// 	console.error(JSON.stringify(err));
	// 	if (err instanceof CustomHTTPError) {
	// 		res.status(err.HTTPCode).send(err);
	// 	}
	// 	next(err);
	// });
	// const end = moment();
	// console.log(`Took ${end.diff(start, "milliseconds")} milliseconds to init RabbitMQ, WebSockets, and HTTP endpoints.`);
	// expressApp.listen(+process.env.HTTP_PORT, () => {
	// 	console.log(`App running on port ${process.env.HTTP_PORT}`);
	// });
}

main().catch((ex) => {
	console.error(ex);
});
