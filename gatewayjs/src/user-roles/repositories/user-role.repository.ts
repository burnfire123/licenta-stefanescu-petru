import { NotFoundException } from "@nestjs/common";
import { Document, Types } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongo.repository";
import { CreateUserRoleDto } from "../dto/create-user-role.dto";
import { UpdateUserRoleDto } from "../dto/update-user-role.dto";
import { UserRole } from "../entities/user-role.entity";
import { IUserRoleRepository } from "./interfaces/user-role.repository.interface";

export class UserRoleRepository extends MongoRepository<UserRole, CreateUserRoleDto, UpdateUserRoleDto> implements IUserRoleRepository {
	async getUsersRoleAndPermissionNames(userId: string): Promise<{ roles: Set<string>; permissions: Set<string>; }> {
		const [results] = await this.model.aggregate<{
			roles: string[];
			permissions: string[];
		}>([
			{
				$lookup: {
					from: "roles",
					localField: "role",
					foreignField: "_id",
					as: "roleObject",
				},
			},
			{
				$unwind: {
					path: "$roleObject",
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$lookup: {
					from: "rolepermissions",
					localField: "roleObject._id",
					foreignField: "role",
					as: "rolePermissionObject",
				},
			},
			{
				$unwind: {
					path: "$rolePermissionObject",
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$lookup: {
					from: "permissions",
					localField: "rolePermissionObject.permission",
					foreignField: "_id",
					as: "permissionObject",
				},
			},
			{
				$unwind: {
					path: "$permissionObject",
					preserveNullAndEmptyArrays: true,
				},
			},
			{
				$match: {
					active: true,
					"roleObject.active": true,
					"rolePermissionObject.active": true,
					"permissionObject.active": true,
					user: userId,
				},
			},
			{
				$project: {
					roleObject: {
						name: true,
					},
					permissionObject: {
						name: true,
					},
				},
			},
			{
				$group: {
					_id: "_id",
					roles: {
						$addToSet: "$roleObject.name",
					},
					permissions: {
						$addToSet: "$permissionObject.name",
					},
				},
			},
		]);
		if (!results) {
			throw new NotFoundException({
				entity: "user",
				id: userId,
			});
		}
		const rolesSet: Set<string> = new Set(results.roles);
		const permissionsSet: Set<string> = new Set(results.permissions);
		return {
			roles: rolesSet,
			permissions: permissionsSet,
		};
	}
	getEntityFromDocument(document: Document<unknown, {}, UserRole> & UserRole & { _id: Types.ObjectId; }): UserRole {
		return {
			id: document.id,
			active: document.active,
			role: document.role,
			user: document.user,
		};
	}

}