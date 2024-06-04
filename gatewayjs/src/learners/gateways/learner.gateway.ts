import { ConflictException, Inject } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { SubscribeMessage, WebSocketGateway } from "@nestjs/websockets";
import EventEmitter from "events";
import { Socket } from "socket.io";
import { EVENT_NAMES } from "../../events/event-names";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";
import { ArticlesService } from "../../articles/services/articles.service";
import { IArticleService } from "../../articles/services/interfaces/article.interface";
import { EventfulTargetService } from "../../targets/services/eventful.target.service";
import { ITargetService } from "../../targets/services/target.service.interface";
import { EventfulTrainDataService } from "../../train-datas/services/eventful.train-data.service";
import { ITrainDataService } from "../../train-datas/services/train-data.service.interface";
import { LearnerStatus } from "../entities/learner-status.entity";
import { EventfulLearnerService } from "../services/eventful.learner.service";
import { ILearnerService } from "../services/interfaces/learner.service.interface";
import { ILearnerGateway } from "./interfaces/learner.gateway.interface";

@WebSocketGateway(8888)
export class LearnerGateway implements ILearnerGateway {
	private webSocketClients: Map<
		string,
		{
			client: Socket;
			learnerId: string;
		}
	> = new Map();
	constructor(
		@Inject(EventfulLearnerService)
		private learnerService: ILearnerService,
		@Inject(EventfulTargetService)
		private targetService: ITargetService,
		@Inject(EventfulTrainDataService)
		private trainDataService: ITrainDataService,
		@Inject(UserRepository)
		private readonly userRepository: IUserRepository,
		@Inject(ArticlesService)
		private articleService: IArticleService,

		@Inject(EventEmitter2) eventEmitter: EventEmitter2,
	) {
		for (const event of [
			EVENT_NAMES.LEARNER.CREATE,
			EVENT_NAMES.LEARNER.UPDATE,
			EVENT_NAMES.LEARNER.DELETE,
			EVENT_NAMES.TRAIN_DATA.CREATE,
			EVENT_NAMES.TRAIN_DATA.UPDATE,
			EVENT_NAMES.TRAIN_DATA.DELETE,
			EVENT_NAMES.ARTICLE.CREATE,
			EVENT_NAMES.ARTICLE.UPDATE,
			EVENT_NAMES.ARTICLE.DELETE,

		]) {
			eventEmitter.on(event, data => this.broadcastEventToClients(event, data));
		}
		console.log(eventEmitter.eventNames());
	}
	async onModuleInit() {
		const learners = await this.learnerService.getAll();
		await Promise.all(
			learners.map(async (l) => {
				try {
					const user = await this.userRepository.findById(l.userId);
					await this.learnerService.update(l.id, {
						status: "offline",
						currentUser: user,
					});
				} catch {

				}
			}),
		);
	}
	async onModuleDestroy() {
		for (const { client } of this.webSocketClients.values()) {
			client.disconnect();
		}
	}
	async handleDisconnect(client: Socket) {
		const { learnerId } = this.webSocketClients.get(client.id) || {};
		console.log(
			`[WS] Client disconnected. Learner: ${learnerId || "unknown id"}. IP: ${client.handshake.address
			}`,
		);
		if (learnerId) {
			try {
				await this.updateLearnerStatus(learnerId, "offline");
			} catch {
				// We ignore errors here, since learnerId must exist by this point
				// Also, if server shuts down, Mongo connection shuts down before we have the chance to update learner's status
				// So, we leave it like this, and make the learners offline on startup
			}
		}
		this.webSocketClients.delete(client.id);
	}
	private broadcastEventToClients(eventType: string, data: any) {
		for (const { client } of this.webSocketClients.values()) {
			if (!client.disconnected) {
				client.emit(eventType, data);
			}
		}
		console.log(`Broadcasted ${eventType} event: ${JSON.stringify(data)}`);
	}
	handleConnection(client: Socket) {
		const ip = client.handshake.address;
		console.log(`[WS] New connection. IP: ${ip}`);
		client.send(
			`Hello! Please provide your token to continue. Example message: {"event": "learnerConnection", "data": {"token": "your_token", "learnerId": "id"}}`,
		);
	}
	afterInit() {
		console.log("Initialized learner WS gateway.");
	}

	async updateLearnerStatus(learnerId: string, status: LearnerStatus) {
		const learner = await this.learnerService.findById(learnerId);
		return this.learnerService.update(learnerId, {
			status,
			currentUser: learner.user,
		});
	}

	@SubscribeMessage("updateLearnerStatus")
	async handleLearnerUpdateStatus(
		client: Socket,
		payload: {
			learnerId: string;
			status: LearnerStatus;
		},
	) {
		try {
			const { learnerId, status } = payload;
			if (!this.webSocketClients.has(client.id)) {
				throw new ConflictException("Learner is not authenticated!");
			}
			if (status === "offline") {
				throw new ConflictException(
					"Can't set a learner's status to offline, it is set only when it closes",
				);
			}
			await this.updateLearnerStatus(learnerId, status);
		} catch (err) {
			console.error(err);
			client.send(JSON.stringify(err));
		}
	}

	@SubscribeMessage("learnerConnection")
	async handleLearnerConnection(client: Socket, payload: any) {
		try {
			const data = payload;
			await this.learnerService.authorizeLearner(data);
			console.log("Authorized learner with the following payload:", data);
			this.webSocketClients.set(client.id, {
				client,
				learnerId: data.learnerId,
			});
			await this.updateLearnerStatus(data.learnerId, "idle");
			const trainData = await this.trainDataService.getAll();
			const targets = await this.targetService.getAll();
			const articles = await this.articleService.getAll();
			return {
				trainData,
				targets,
				articles,
			};
		} catch (err) {
			console.error(`Error authenticating learner ${payload}: ${err}`);
			client.send(JSON.stringify(err));
		}
	}
}
