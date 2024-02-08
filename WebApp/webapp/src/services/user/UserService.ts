import axios from "axios";
import { User } from "../../models/User";
import { GatewayService } from "../GatewayService";
export interface IUserService {
	login(username: string, password: string): Promise<string>,
	getCurrentUser(userToken: string): Promise<User>;
}

export class UserService extends GatewayService implements IUserService {
	constructor() {
		super("user");
	}
	async getCurrentUser(userToken: string): Promise<User> {
		const { data } = await axios.get(this.getEndpointUrl("currentUser"), this.getDefaultRequestOptions(userToken));
		return data;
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
