import { CRUDService, ICRUDService } from "./CRUDService";
import ApplyFilterOperation from "./operations/ContentFilter/ApplyFilterOperation";
import ApplyFiltersOperation from "./operations/ContentFilter/ApplyFiltersOperation";
import CreateContentFilterRuleOperation from "./operations/ContentFilter/CreateOperation";
import { ContentFilterRule } from "../models/ContentFilter";
import { Db, ObjectId } from "mongodb";
import { Injectable } from "@nestjs/common";

export interface IContentFilterService extends ICRUDService<ContentFilterRule> {
  applyFilter({ type, ruleId }: { type: string; ruleId: ObjectId }): Promise<any>;
  applyFilters(): Promise<any>;
}

@Injectable()
export class ContentFilterService extends CRUDService<ContentFilterRule>
	implements IContentFilterService {
	constructor(dbConnection: Db) {
		super(dbConnection, "contentFilterRule", {
			type: {
				presence: true,
				inclusion: ["exact", "regex"],
			},
			matchAction: {
				presence: true,
				inclusion: ["delete", "reject"],
			},
			value: {
				presence: true,
			},
		}, {
			rejectedContent: true,
		});
	}
	private applyFilterOperation: ApplyFilterOperation = new ApplyFilterOperation(
		this.dbConnection,
	);
	private applyFiltersOperation: ApplyFiltersOperation =
		new ApplyFiltersOperation(this.dbConnection);
	createOperation: CreateContentFilterRuleOperation = new CreateContentFilterRuleOperation(this.dbConnection);
	async applyFilter(data: { ruleId: ObjectId }): Promise<any> {
		return this.applyFilterOperation.execute(data);
	}
	async applyFilters(): Promise<any> {
		return this.applyFiltersOperation.execute();
	}
}
