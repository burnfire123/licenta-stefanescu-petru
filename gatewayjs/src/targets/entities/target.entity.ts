import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";
import { TargetOccurrence } from "../../target-occurrences/entities/target-occurrence.entity";
import { TargetRelation } from "./target-relation.entity";

@Schema({
	timestamps: true,
})
export class Target implements Entity {
	id: string;
	@Prop({
		required: true,
	})
	name: string;
	@Prop({
		required: true,
	})
	type: string;
	@Prop({
		type: "object",
	})
	data: object;
	@Prop({
		default: [],
	})
	aliases: string[];
	occurrences: TargetOccurrence[];
	@Prop({
		required: true,
		default: [],
		type: [
			{
				otherId: {
					type: mongoose.Schema.Types.ObjectId,
					required: true,
					ref: Target.name,
				},
				active: {
					required: true,
					type: mongoose.Schema.Types.Boolean,
					default: true,
				},
				kind: {
					required: true,
					type: mongoose.Schema.Types.String,
					enum: ["parent", "child"],
				},
				data: { type: "object" },
			},
		],
	})
	relations: TargetRelation[];
}
export type TargetDocument = mongoose.HydratedDocument<Target>;
export const TargetSchema = SchemaFactory.createForClass(Target);
