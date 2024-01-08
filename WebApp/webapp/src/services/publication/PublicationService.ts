import axios from "axios";
import { Publication } from "../../models/Publication";
import { GatewayService } from "../GatewayService";

export interface IPublicationService {
	getAll(token: string): Promise<Publication[]>
	findById(token: string, id: string): Promise<Publication>
	delete(token: string, id: string): Promise<void>
}

export class PublicationService extends GatewayService implements IPublicationService {
	constructor() {
		super("publication");
	}
	delete(token: string, id: string): Promise<void> {
		return axios.delete(this.getEndpointUrl(id), this.getDefaultRequestOptions(token));
	}
	async findById(token: string, id: string): Promise<Publication> {
		const { data } = await axios.get(this.getEndpointUrl(id), this.getDefaultRequestOptions(token));
		return data;
	}

	async getAll(token: string): Promise<Publication[]> {
		const { data } = await axios.get(this.getEndpointUrl(), this.getDefaultRequestOptions(token));
		return data;
	}
}
export default new PublicationService();