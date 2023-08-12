import { Db, ObjectId, WithId } from "mongodb";
import { Target, TargetRelation } from "../../../models/Target";
import { Operation } from "../Operation";
import { EntityName } from "../../../models/EntityName";

type IInput = ObjectId | Array<TargetRelation & { _id?: ObjectId }>;
type IOutput = void;
export default class RemoveRelationsFromRelatedTargetsOperation extends Operation<IInput, IOutput> {
	constructor(dbConnection: Db, entityName: EntityName) {
		super(dbConnection, entityName);
	}
	private async removeByTargetId(data: ObjectId) {
		return this.dbConnection.collection<Target>(this.entityName).updateMany({
			relations: {
				$elemMatch: {
					otherId: data
				}
			}}, {
			$pull: {
				relations: {
					otherId: data
				}
			}
		});
	}
	async execute(data: IInput): Promise<void> {
		if (data instanceof ObjectId) {
			await this.removeByTargetId(data);
		} else if (data instanceof Array<WithId<TargetRelation>>) {
			await this.removeByRelations(data);
		}
	}
	async removeByRelations(data: Array<TargetRelation & { _id?: ObjectId }>) {
		const ids = data.map(r => r._id);
		return this.dbConnection.collection<Target>(this.entityName).updateMany({
			relations: {
				$elemMatch: {
					_id: {
						$in: ids
					}
				}
			}}, {
			$pull: {
				relations: {
					_id: {
						$in: ids
					}
				}
			}
		});
	}
    
}