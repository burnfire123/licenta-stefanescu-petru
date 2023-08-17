import { Inject } from "@nestjs/common";
import {
  OnGatewayConnection,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
} from "@nestjs/websockets";
import { IncomingMessage } from "http";
import { Socket } from "socket.io";
import { ITargetService } from "src/target/target.interface";
import { EventEmittingTargetService } from "src/target/target.service";
import { ITrainDataService } from "src/train-data/train-data.interface";
import { EventEmittingTrainDataService } from "src/train-data/train-data.service";
import { EventEmitter } from "stream";
import { ILearnerService } from "./learner.interface";
import { EventEmittingLearnerService } from "./learner.service";

@WebSocketGateway(8888)
export class LearnerGateway implements OnGatewayInit, OnGatewayConnection {
  constructor(
    @Inject(EventEmittingLearnerService)
    private learnerService: ILearnerService,
    @Inject(EventEmittingTargetService)
    private targetService: ITargetService,
    @Inject(EventEmittingTrainDataService)
    private trainDataService: ITrainDataService,
    @Inject("learnerEventEmitter") learnerEventEmitter: EventEmitter,
  ) {
    learnerEventEmitter.on("create", console.log);
    learnerEventEmitter.on("update", console.log);
    learnerEventEmitter.on("delete", console.log);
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

  @SubscribeMessage("learnerConnection")
  async handleLearnerConnection(client: Socket, payload: any) {
    try {
      await this.learnerService.authorizeLearner(payload);
      const trainData = await this.trainDataService.getAll();
      const targets = await this.targetService.getAll();
      return {
        trainData,
        targets,
      };
    } catch (err) {
      console.error(err);
      client.send(JSON.stringify(err));
    }
  }
}
