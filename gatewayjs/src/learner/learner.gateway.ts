import { Inject } from "@nestjs/common";
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
} from "@nestjs/websockets";
import { IncomingMessage } from "http";
import { Socket } from "socket.io";
import { EventEmitter } from "stream";
import { IArticleService } from "../article/article.interface";
import { ArticleService } from "../article/article.service";
import { ITargetService } from "../target/target.interface";
import { EventEmittingTargetService } from "../target/target.service";
import { ITrainDataService } from "../train-data/train-data.interface";
import { EventEmittingTrainDataService } from "../train-data/train-data.service";
import { ILearnerService } from "./learner.interface";
import { EventEmittingLearnerService } from "./learner.service";

@WebSocketGateway(8888)
export class LearnerGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  private webSocketClients: Map<
    string,
    {
      client: Socket;
      learnerId: string;
    }
  > = new Map();
  constructor(
    @Inject(EventEmittingLearnerService)
    private learnerService: ILearnerService,
    @Inject(EventEmittingTargetService)
    private targetService: ITargetService,
    @Inject(EventEmittingTrainDataService)
    private trainDataService: ITrainDataService,
    @Inject(ArticleService)
    private articleService: IArticleService,
    @Inject("learnerEventEmitter") learnerEventEmitter: EventEmitter,
  ) {
    learnerEventEmitter.on("create", (data) =>
      this.broadcastEventToClients("create", data),
    );
    learnerEventEmitter.on("update", (data) =>
      this.broadcastEventToClients("update", data),
    );
    learnerEventEmitter.on("delete", (data) =>
      this.broadcastEventToClients("delete", data),
    );
  }
  async handleDisconnect(client: Socket) {
    const { learnerId } = this.webSocketClients.get(client.id) || {};
    console.log(
      `[WS] Client disconnected. Learner: ${learnerId || "unknown id"}.`,
    );
    if (learnerId) {
      await this.updateLearnerStatus(learnerId, "offline");
    }
    this.webSocketClients.delete(client.id);
  }
  private broadcastEventToClients(eventType: string, data: any) {
    const payload = {
      eventType,
      ...data,
    };
    for (const { client } of this.webSocketClients.values()) {
      client.send(JSON.stringify(payload));
    }
    console.log("Broadcasted event: ", payload);
  }
  handleConnection(client: Socket, req: IncomingMessage) {
    const ip = req.socket.remoteAddress;
    console.log(`[WS] New connection. IP: ${ip}`);
    client.send(
      `Hello! Please provide your token to continue. Example message: {"event": "learnerConnection", "data": {"token": "your_token", "learnerId": "id"}}`,
    );
  }
  afterInit() {
    console.log("Initialized learner WS gateway.");
  }

  async updateLearnerStatus(learnerId: string, status: "offline" | "idle") {
    return this.learnerService.update(
      learnerId,
      Object.assign({
        status,
      }),
    );
  }

  @SubscribeMessage("learnerConnection")
  async handleLearnerConnection(client: Socket, payload: any) {
    try {
      await this.learnerService.authorizeLearner(payload);
      console.log("Authorized learner with the following payload:", payload);
      this.webSocketClients.set(client.id, {
        client,
        learnerId: payload.learnerId,
      });
      await this.updateLearnerStatus(payload.learnerId, "idle");
      const trainData = await this.trainDataService.getAll();
      const targets = await this.targetService.getAll();
      const articles = await this.articleService.getAll();
      return {
        trainData,
        targets,
        articles,
      };
    } catch (err) {
      console.error(err);
      client.send(JSON.stringify(err));
    }
  }
}
