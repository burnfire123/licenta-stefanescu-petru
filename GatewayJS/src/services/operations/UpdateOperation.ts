import { EntityName } from "../../models/EntityName";
import ValidationError from "../../models/errors/ValidationError";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";
import { Db, ObjectId, WithId } from "mongodb";

export default class UpdateOperation<Entity>
	extends Operation<Partial<Entity> & { _id: ObjectId }, WithId<Entity>> {
	private findByIdOperation: FindByIdOperation<Entity>;
	constructor(
		dbConnection: Db,
		entityName: EntityName,
		constraints: IValidatorConstraints,
	) {
		super(dbConnection, entityName, constraints);
		this.findByIdOperation = new FindByIdOperation(
			dbConnection,
			entityName,
			constraints,
		);
	}
	async execute(data: Partial<Entity> & { _id: ObjectId }): Promise<WithId<Entity>> {
		delete data["currentUser"];
		const errors = this.validate(data);
		const { _id } = data;
		if (errors) {
			throw new ValidationError(this.entityName, "", errors);
		}
		await this.findByIdOperation.execute(_id);
		await this.dbConnection.collection(this.entityName).updateOne({
			_id,
		}, {
			$set: data
		});
		const found = await this.findByIdOperation.execute(_id);
		return found;
	}
}
