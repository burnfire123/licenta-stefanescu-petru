import { User } from "@/models/User";
import { gateway } from "./Gateway";

interface IAuthService {
	login(username: string, password: string): Promise<{ token: string }>;
}

class AuthService implements IAuthService {
	private readonly gateway = gateway;
	async login(username: string, password: string): Promise<{ token: string }> {
		const result: { token: string } = await this.gateway.post("/users/login", {
			username, password
		});
		return result;
	}
	async getCurrentUser(token: string): Promise<User> {
		const result: User = await this.gateway.get("/users/currentUser", undefined, token);
		return result;
	}

}

export default new AuthService();