import axios from "axios";
import { Publication, PublicationDTO } from "../../models/Publication";
import { WithId } from "../../models/WithId";
import { GatewayService } from "../GatewayService";

export interface IPublicationService {
	getAll(token: string): Promise<Publication[]>
	findById(token: string, id: string): Promise<Publication>
	delete(token: string, id: string): Promise<Publication>
	update(token: string, updateData: WithId<PublicationDTO>): Promise<Publication>
	create(token: string, createData: PublicationDTO): Promise<Publication>
}

export class PublicationService extends GatewayService implements IPublicationService {
	constructor() {
		super("publication");
	}
	async create(token: string, createData: PublicationDTO): Promise<Publication> {
		const { data } = await axios.post(this.getEndpointUrl(), createData, this.getDefaultRequestOptions(token));
		return data;
	}
	async update(token: string, updateData: WithId<PublicationDTO>): Promise<Publication> {
		const { id } = updateData;
		const { data } = await axios.put(this.getEndpointUrl(id), updateData, this.getDefaultRequestOptions(token));
		return data;
	}
	async delete(token: string, id: string): Promise<Publication> {
		const { data } = await axios.delete(this.getEndpointUrl(id), this.getDefaultRequestOptions(token));
		return data;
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