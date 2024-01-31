import axios from "axios";
import { WithId } from "../../models/WithId";
import { GatewayService } from "../GatewayService";
import { ICRUDService } from "./ICRUDService";

export class CRUDService<TEntity, TEntityDTO> extends GatewayService implements ICRUDService<TEntity, TEntityDTO> {
	async create(token: string, createData: TEntityDTO): Promise<TEntity> {
		const { data } = await axios.post(this.getEndpointUrl(), createData, this.getDefaultRequestOptions(token));
		return data;
	}
	async update(token: string, updateData: WithId<TEntityDTO>): Promise<TEntity> {
		const { id } = updateData;
		const { data } = await axios.put(this.getEndpointUrl(id), updateData, this.getDefaultRequestOptions(token));
		return data;
	}
	async delete(token: string, id: string): Promise<TEntity> {
		const { data } = await axios.delete(this.getEndpointUrl(id), this.getDefaultRequestOptions(token));
		return data;
	}
	async findById(token: string, id: string): Promise<TEntity> {
		const { data } = await axios.get(this.getEndpointUrl(id), this.getDefaultRequestOptions(token));
		return data;
	}

	async getAll(token: string): Promise<TEntity[]> {
		const { data } = await axios.get(this.getEndpointUrl(), this.getDefaultRequestOptions(token));
		return data;
	}
}