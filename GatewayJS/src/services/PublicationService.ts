import { CRUDService, ICRUDService } from "./CRUDService";
import { Db, ObjectId, WithId } from "mongodb";
import { Publication } from "../models/Publication";
import CreateOperation from "./operations/CreateOperation";
import CreatePublicationOperation from "./operations/Publication/CreateOperation";
import UpdateOperation from "./operations/UpdateOperation";
import UpdatePublicationOperation from "./operations/Publication/UpdateOperation";
import { Injectable } from "@nestjs/common";

export interface IPublicationService extends ICRUDService<Publication> {
}

@Injectable()
export class PublicationService extends CRUDService<Publication>
	implements IPublicationService {
	constructor(dbConnection: Db) {
		super(dbConnection, "publication", {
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
			crawlerId: {
				presence: true,
			},
		});
	}

	protected createOperation: CreateOperation<Publication> = new CreatePublicationOperation(this.dbConnection);
	protected updateOperation: UpdateOperation<Publication> = new UpdatePublicationOperation(this.dbConnection);

	async create(data: Publication): Promise<WithId<Publication>> {
		return this.createOperation.execute(data);
	}

	async update(id: ObjectId, data: Publication): Promise<WithId<Publication>> {
		return this.updateOperation.execute({ _id: id, ...data });
	}
}
