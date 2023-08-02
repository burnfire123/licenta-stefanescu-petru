import { ObjectId, WithId } from "mongodb";
import { Target } from "../../../models/Target";
import DeleteOperation from "../DeleteOperation";

export default class DeleteTargetOperation extends DeleteOperation<Target> {
	async execute(data: ObjectId): Promise<WithId<Target>> {
		const result = await super.execute(data);
		if (result.parentId) {
			const parent = await this.findByIdOperation.execute(result.parentId);
			parent.childrenIds = parent.childrenIds.filter(id => !id.equals(result._id));
			await this.dbConnection.collection(this.entityName).updateOne({
				_id: parent._id
			}, {
				$set: {
					childrenIds: parent.childrenIds
				}
			});
            
		}
		if (result.childrenIds) {
			for (const id of result.childrenIds) {
				const child = await this.findByIdOperation.execute(id);
				await this.dbConnection.collection(this.entityName).updateOne({
					_id: child._id
				}, {
					$set: {
						parentId: null
					}
				});
			}
		}
		return result;
	}
}