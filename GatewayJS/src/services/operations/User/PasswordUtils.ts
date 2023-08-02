import bcrypt from "bcrypt";
import crypto from "crypto";
import PasswordValidator from "password-validator";
import constants from "../../../models/constants";
import ValidationError from "../../../models/errors/ValidationError";
import { Db } from "mongodb";
import { User, UserPassword } from "../../../models/User";

interface ILoginData {
  username: string;
  password: string;
}

export default class PasswordUtils {
	passwordValidationSchema = new PasswordValidator().min(
		constants.MIN_PASSWORD_LENGTH,
	).digits().letters();
	constructor(private dbConnection: Db) {
	}
	generateToken() {
		return crypto.randomBytes(128).toString("hex");
	}
	generatePasswordHash(password: string) {
		return bcrypt.hashSync(password, 10);
	}
	async findUserByToken(token: string): Promise<{ user: User }> {
		if (!token) {
			throw new ValidationError("", "NO_TOKEN_PROVIDED", "No token provided.");
		}
		const [{user}] = await this.dbConnection.collection("userPassword").aggregate([
			{
				"$lookup": {
					"from": "user",
					"localField": "userId",
					"foreignField": "_id",
					"as": "user",
				},
			},
			{
				"$unwind": {
					"path": "$user",
				},
			},
			{
				"$project": {
					"token": true,
					"user": true,
					"activePassword": "$active",
					"_id": false,
				},
			},
			{
				"$match": {
					token,
					"user.status": "active",
					"activePassword": true,
				},
			},
		]).toArray();
		return { user };
	}
	async searchUserPassword(data: ILoginData): Promise<UserPassword> {
		const loginError = new ValidationError("", "LOGIN_ERROR");
		const { username, password } = data;
		if (!username || !password) {
			throw loginError;
		}
		const user = await this.dbConnection.collection<User>("user").findOne({
			username,
		});
		if (!user) {
			throw loginError;
		}
		const currentPassword = await this.dbConnection.collection("userPassword")
			.findOne<UserPassword>({
				$and: [
					{
						active: true,
					},
					{
						userId: user._id,
					},
				],
			});
		if (!currentPassword) {
			throw loginError;
		}
		if (!bcrypt.compareSync(password, currentPassword.value)) {
			throw loginError;
		}
		return currentPassword;
	}
	async renewUserPassword(plainTextPassword: string, userId: string) {
		this.validatePasswordString(plainTextPassword);
		const collection = this.dbConnection.collection<UserPassword>(
			"userPassword",
		);
		await collection.updateMany({
			userId,
		}, { active: false });
		const { insertedId: newUserPasswordId } = await collection.insertOne({
			value: this.generatePasswordHash(plainTextPassword),
			token: this.generateToken(),
			active: true,
			userId,
		});
		return collection.findOne({
			_id: newUserPasswordId,
		});
	}
	validatePasswordString(password: string) {
		if (!this.passwordValidationSchema.validate(password)) {
			throw new ValidationError("", "PASSWORD_ERROR");
		}
	}
}
