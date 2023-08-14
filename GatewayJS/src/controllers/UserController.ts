import { WithId } from "mongodb";
import { User, ILoginData } from "../models/User";
import { IChangePasswordData, IRegisterData, IUserService } from "../services/UserService";

export default class UserController implements IUserService {
	constructor(private service: IUserService) { }
	register(data: IRegisterData): Promise<WithId<User & { token: string; }>> {
		return this.service.register(data);
	}
	login(data: ILoginData): Promise<{ token: string; }> {
		return this.service.login(data);
	}
	changePassword(data: IChangePasswordData): Promise<{ token: string; }> {
		return this.service.changePassword(data);
	}
	findUserByToken(token: string): Promise<User> {
		return this.service.findUserByToken(token);
	}

}