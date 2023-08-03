import { Channel } from "amqplib";
import { InvalidConfigError } from "./models/errors/InvalidConfigError";
import { acquireDbConnection, acquireRedisConnection, acquireRmqConnection, acquireWebSocketServer } from "./setup";
import { Db, MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import express from "express";
import moment from "moment";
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
import PasswordUtils from "./services/operations/User/PasswordUtils";
import { TrainDataService } from "./services/TrainDataService";
import TargetService from "./services/TargetService";
import { LearnerService } from "./services/LearnerService";
let dbConnection: MongoClient;
let mongoDb: Db;
let rmqChannel: Channel;
let redisConnection;
dotenv.config();
const env = "development";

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
	const publicationService = new PublicationService(mongoDb);
	const articleService = new ArticleService(mongoDb);
	const crawlerService = new CrawlerService(mongoDb);
	const contentFilterService = new ContentFilterService(mongoDb);
	const rejectedContentService = new RejectedContentService(mongoDb);
	const userService = new UserService(mongoDb);
	const permissionService = new PermissionService(mongoDb);
	const roleService = new RoleService(mongoDb);
	const trainDataService = new TrainDataService(mongoDb);
	const authorizationService = new AuthorizationService(mongoDb);
	const rateLimitingService = new RateLimitingService(redisConnection);
	const targetService = new TargetService(mongoDb);
	const learnerService = new LearnerService(mongoDb);
	await acquireWebSocketServer({
		trainDataService,
		targetService,
		learnerService,
		userService
	});
	await authorizationService.init();
	const rmqServices: IRMQService[] = [articleService];
	rmqServices.forEach((service) => service.mapRMQMethods(rmqChannel));
	const httpServices = [
		publicationService,
		articleService,
		crawlerService,
		contentFilterService,
		rejectedContentService,
		userService,
		permissionService,
		roleService,
		trainDataService,
		targetService
	];
	const expressApp = express();
	expressApp.use(express.json());
	expressApp.use(morgan("combined"));
	expressApp.use(rateLimitMiddleware(rateLimitingService));
	expressApp.use(authorizationMiddleware(authorizationService, new PasswordUtils(mongoDb)));
	httpServices.forEach((service) => {
		const startTime = moment();
		service.mapHTTPRoutes(expressApp);
		const endTime = moment();
		console.log(
			`[${service.constructor.name}]Mapped HTTP routes in ${
				endTime.diff(startTime, "milliseconds")
			} milliseconds.`,
		);
	});
	expressApp.use(function (err, _req, res, next) {
		if (!err) {
			return next();
		}
		console.error(JSON.stringify(err));
		if (err instanceof CustomHTTPError) {
			res.status(err.HTTPCode).send(err);
		}
		next(err);
	});
	expressApp.listen(+process.env.HTTP_PORT, () => {
		console.log(`App running on port ${process.env.HTTP_PORT}`);
	});
}

main().catch((ex) => {
	console.error(ex);
});
