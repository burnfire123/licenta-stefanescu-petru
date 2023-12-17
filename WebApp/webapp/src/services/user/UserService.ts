import axios from "axios";
import { GatewayService } from "../GatewayService";
export interface IUserService {
	login(username: string, password: string): Promise<string>
}

export class UserService extends GatewayService implements IUserService {
	constructor() {
		super("user");
	}
	async login(username: string, password: string): Promise<string> {
		const { data: { token } } = await axios.post(this.getEndpointUrl("login"), {
			username,
			password
		});
		return token;
	}

}

export default new UserService();
