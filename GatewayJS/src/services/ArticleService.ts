import { CRUDService, ICRUDService } from "./CRUDService";
import IRMQService from "./IRMQService";
import { Channel } from "amqplib";
import CreateArticleOperation from "./operations/Article/CreateOperation";
import { Article } from "../models/Article";
import { Db } from "mongodb";
import UpdateOperation from "./operations/UpdateOperation";
import UpdateArticleOperation from "./operations/Article/UpdateOperation";
import { Injectable } from "@nestjs/common";

export interface IArticleService extends ICRUDService<Article> {
}

@Injectable()
export class ArticleService extends CRUDService<Article>
	implements IArticleService, IRMQService {
	mapRMQMethods(channel: Channel) {
		channel.consume("articles", async (msg) => {
			const decodedMessage = JSON.parse(msg.content.toString());
			try {
				await this.create(decodedMessage);
				console.log(`Added article from RMQ. Additional data: ${
					JSON.stringify({
						decodedMessage,
					})
				}`);
				channel.ack(msg);
			} catch (err) {
				console.error("RMQ Error:", err);
				channel.reject(msg, false);
			}
		}, {
			noAck: false,
		});
	}
	constructor(dbConnection: Db) {
		super(dbConnection, "article", {
			name: {
				presence: true,
				length: {
					minimum: 6,
				},
				type: "string",
			},
			url: {
				presence: true,
				length: {
					minimum: 6,
				},
				type: "string",
				url: true,
			},
			content: {
				presence: true,
				type: "array",
			},
		}, {
			publication: true,
			rejectedContents: true,
		});
	}
	createOperation: CreateArticleOperation = new CreateArticleOperation(
		this.dbConnection
	);
	protected updateOperation: UpdateOperation<Article> = new UpdateArticleOperation(
		this.dbConnection
	);
}
