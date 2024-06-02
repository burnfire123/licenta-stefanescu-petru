import { Controller, Get, Inject, Headers, Patch, Post, Body } from "@nestjs/common";
import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { LoginUserDto } from "../dto/login-user";
import { RegisterUserDto } from "../dto/register-user";
import { User } from "../entities/user.entity";
import { IUserService } from "../services/user.service.interface";
import { UsersService } from "../services/users.service";
import { IUserController } from "./user.controller.interface";
import { ApiConflictResponse, ApiTooManyRequestsResponse } from "@nestjs/swagger";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";

@Controller("users")
export class UsersController implements IUserController {
	constructor(
		@Inject(UsersService) private readonly usersService: IUserService
	) { }
	@Post("register")
	@BasicSwaggerController()
	register(data: RegisterUserDto): Promise<Omit<User, "passwords"> & { token: string }> {
		return this.usersService.register(data);
	}
	@Post("login")
	@ApiConflictResponse({
		description: "The request can't be processed because the provided data isn't valid",
		schema: {
			type: "object",
			properties: {
				error: { type: "string", description: "Aggregated errors", example: "\"name\" is required." },
				timestamp: { type: "string", description: "When the error took place, ISO time." }
			}
		}
	})
	@ApiTooManyRequestsResponse({
		description: "The request can't be processed because you have made too many requests in a short period of time. Try again later",
	})
	login(@Body() data: LoginUserDto): Promise<{ token: string }> {
		return this.usersService.login(data);
	}
	@Patch("changePassword")
	@BasicSwaggerController()
	changePassword(data: ChangeUserPasswordDto): Promise<{ token: string }> {
		return this.usersService.changePassword(data);
	}
	@Get("currentUser")
	@BasicSwaggerController()
	async getCurrentUser(@Headers("Authorization") token: string): Promise<Omit<User, "passwords">> {
		return this.usersService.findUserByToken(token.substring("Bearer ".length));
	}
}
