import { IsString } from "class-validator";

export class ILoginData {
	@IsString()
	username: string;
	@IsString()
	password: string;
}