import { RawData, WebSocket } from "ws";
import { ILearnerService } from "./services/LearnerService";
import { ITargetService } from "./services/TargetService";
import { ITrainDataService } from "./services/TrainDataService";
import { IAuthorizeLearnerInput } from "./services/operations/Learner/AuthorizeLearnerOperation";
import ValidationError from "./models/errors/ValidationError";

export interface IWSManager {
    handleMessage(message: RawData, ws: WebSocket);
}

export default class WSManger implements IWSManager {
	constructor(
    private trainDataService: ITrainDataService,
    private targetService: ITargetService,
    private learnerService: ILearnerService,
	) {
	}
	async handleMessage(message: RawData, ws: WebSocket) {
		try {
			const data = JSON.parse(message.toString());
			if (!data.type) {
				throw new ValidationError("No message type provided");
			}
			if (!data.learnerId) {
				throw new ValidationError("No learnerId provided");
			}
			const { type } = data;
			const learner = await this.learnerService.findById(data.learnerId);
			const actions = {
				connect: () => this.handleLearnerConnection(data)
			};
			const results = await actions[type]();
			results.learner = learner;
			ws.send(JSON.stringify(results));
		} catch (err) {
			ws.send(JSON.stringify(err));
			console.error(err);
		}
	}
	private async handleLearnerConnection(input: IAuthorizeLearnerInput) {
		await this.authorizeLearner(input);
		const trainData = await this.trainDataService.getAll();
		const targets = await this.targetService.getAll();
		return {
			trainData,
			targets
		};
	}
	private authorizeLearner(input: IAuthorizeLearnerInput) {
		return this.learnerService.authorizeLearner(input);
	}
}
