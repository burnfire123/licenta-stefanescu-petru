import { Connection } from "typeorm";
import { EntityId } from "../models/Entity";
import Validator from "../models/Validator";

export default abstract class Repo<E>{
    connection: Connection;
    validator: Validator<E>;
    constructor(connection: Connection, validator: Validator<E>) {
        this.connection = connection;
        this.validator = validator;
    }
    abstract create(entity: E): Promise<E>;
    abstract find(id: EntityId): Promise<E>;
    abstract findAll(): Promise<E[]>;
    abstract update(entity: E): Promise<E>;
    delete(id: number): void{
        if(!this.find(id))
            throw new Error(`Party with id ${id} not found`);
    }
}