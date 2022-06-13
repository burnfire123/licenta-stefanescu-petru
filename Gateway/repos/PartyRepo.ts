import { Connection } from "typeorm";
import { EntityId } from "../models/Entity";
import CustomError from "../models/Error/CustomError";
import Party from "../models/Party/Party";
import Validator from "../models/Validator";
import Repo from "./Repo";

export default class PartyRepo extends Repo<Party>{
    constructor(connection: Connection, validator: Validator<Party>) {
        super(connection, validator);
    }
    async create(entity: Party): Promise<Party> {
        this.validator.validate(entity);
        return this.connection.getRepository(Party).save(entity);
    }
    async find(id: EntityId): Promise<Party> {
        if(id!==0 && !id)
        {
            throw new CustomError("Id is undefined", 400);
        }
        const result = await this.connection.getRepository(Party).findOne(id);
        if(!result)
            throw new CustomError(`Party with id ${id} not found`, 404);
        return result;
    }
    findAll(): Promise<Party[]> {
        return this.connection.getRepository(Party).find();
    }
    async update(entity: Party): Promise<Party> {
        await this.find(entity.id);
        this.validator.validate(entity);
        return this.connection.getRepository(Party).save(entity);
    }
    async delete(id: number): Promise<void> {
        super.delete(id);
        await this.connection.getRepository(Party).delete(id);
    }
}