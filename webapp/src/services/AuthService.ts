import { gateway } from "./Gateway";

interface IAuthService {
	login(username: string, password: string): Promise<string>;
}

class AuthService implements IAuthService {
	private readonly gateway = gateway;
	async login(username: string, password: string): Promise<string> {
		const token: string = await this.gateway.post("/users/login", {
			username, password
		});
		return token;
	}

}

export default new AuthService();