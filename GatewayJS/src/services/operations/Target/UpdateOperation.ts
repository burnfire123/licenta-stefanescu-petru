import { ObjectId, WithId } from "mongodb";
import { Target } from "../../../models/Target";
import UpdateOperation from "../UpdateOperation";
import FindByIdOperation from "../FindByIdOperation";
import ConflictError from "../../../models/errors/ConflictError";

export default class UpdateTargetOperation extends UpdateOperation<Target> {
	private findTargetById: FindByIdOperation<Target> = new FindByIdOperation(this.dbConnection, this.entityName);
	async execute(data: Partial<Target> & { _id: ObjectId; }): Promise<WithId<Target>> {
		let parent: WithId<Target>, children: WithId<Target>[];
		if (data.parentId) {
			parent = await this.findTargetById.execute(data.parentId);
		}
		if (data.childrenIds) {
			children = await Promise.all(data.childrenIds.map(id => this.findTargetById.execute(id)));
			if (children.some(child => child.parentId)) {
				throw new ConflictError("Can't create target with children that already have parents");
			}
		}
		const result = await super.execute(data);
		if (parent) {
			const newChildrenIds = parent.childrenIds ? [...parent.childrenIds] : [];
			await this.dbConnection.collection(this.entityName).updateOne({
				_id: parent._id
			}, {
				$set: {
					childrenIds: [...newChildrenIds, result._id]
				}
			});
		}
		if (children) {
			const newParentId = result._id;
			await this.dbConnection.collection(this.entityName).updateMany({
				_id: {
					$in: children.map(child => child._id)
				}
			}, {
				$set: {
					parentId: newParentId
				}
			});
		}
		const finalTarget = await this.findTargetById.execute(result._id);
		return finalTarget;
	}
}