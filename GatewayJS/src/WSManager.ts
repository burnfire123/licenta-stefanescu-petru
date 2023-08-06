import { RawData, WebSocket } from "ws";
import { ILearnerService } from "./services/LearnerService";
import { ITargetService } from "./services/TargetService";
import { ITrainDataService } from "./services/TrainDataService";
import { IAuthorizeLearnerInput } from "./services/operations/Learner/AuthorizeLearnerOperation";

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
				throw new Error("No message type provided");
			}
			const { type } = data;
			const actions = {
				connect: () => this.handleLearnerConnection(data)
			};
			ws.send(JSON.stringify(await actions[type]()));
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
