import { Controller, Get, Inject, Headers, Patch, Post, Body } from "@nestjs/common";
import { ChangeUserPasswordDto } from "../dto/change-user-password";
import { LoginUserDto } from "../dto/login-user";
import { RegisterUserDto } from "../dto/register-user";
import { User } from "../entities/user.entity";
import { IUserService } from "../services/user.service.interface";
import { UsersService } from "../services/users.service";
import { IUserController } from "./user.controller.interface";

@Controller("users")
export class UsersController implements IUserController {
	constructor(
		@Inject(UsersService) private readonly usersService: IUserService
	) { }
	@Post("register")
	register(data: RegisterUserDto): Promise<Omit<User, "passwords"> & { token: string }> {
		return this.usersService.register(data);
	}
	@Post("login")
	login(@Body() data: LoginUserDto): Promise<{ token: string }> {
		return this.usersService.login(data);
	}
	@Patch("changePassword")
	changePassword(data: ChangeUserPasswordDto): Promise<{ token: string }> {
		return this.usersService.changePassword(data);
	}
	@Get("currentUser")
	async getCurrentUser(@Headers("Authorization") token: string): Promise<Omit<User, "passwords">> {
		return this.usersService.findUserByToken(token.substring("Bearer ".length));
	}
}
