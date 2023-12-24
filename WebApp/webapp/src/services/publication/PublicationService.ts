import axios from "axios";
import { Publication } from "../../models/Publication";
import { GatewayService } from "../GatewayService";

export interface IPublicationService {
	getAll(token: string): Promise<Publication[]>
}

export class PublicationService extends GatewayService implements IPublicationService {
	constructor() {
		super("publication");
	}

	async getAll(token: string): Promise<Publication[]> {
		const { data } = await axios.get(this.getEndpointUrl(), {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});
		return data;
	}
}
export default new PublicationService();