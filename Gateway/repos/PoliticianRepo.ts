import { Connection } from "typeorm";
<<<<<<< HEAD
=======
import CustomError from "../models/Error/CustomError";
>>>>>>> Gateway
import Politician from "../models/Politician/Politician";
import Validator from "../models/Validator";
import Repo from "./Repo";

export default class PoliticianRepo extends Repo<Politician> {
    constructor(connection: Connection, validator: Validator<Politician>) {
        super(connection, validator);
    }
    async create(entity: Politician): Promise<Politician> {
        this.validator.validate(entity);
        return this.connection.getRepository(Politician).save(entity);
    }
    async find(id: number | undefined): Promise<Politician> {
        if (id!==0 && !id) {
<<<<<<< HEAD
            throw new Error("Id is undefined");
        }
        const result = await this.connection.getRepository(Politician).findOne(id);
        if (!result)
            throw new Error(`Politician with id ${id} not found`);
=======
            throw new CustomError("Id is undefined", 400);
        }
        const result = await this.connection.getRepository(Politician).findOne(id);
        if (!result)
            throw new CustomError(`Politician with id ${id} not found`, 404);
>>>>>>> Gateway
        return result;
    }
    findAll(): Promise<Politician[]> {
        return this.connection.getRepository(Politician).find();
    }
    async update(entity: Politician): Promise<Politician> {
        await this.find(entity.id);
        this.validator.validate(entity);
        return this.connection.getRepository(Politician).save(entity);
    }
    async delete(id: number): Promise<void> {
        super.delete(id);
        await this.connection.getRepository(Politician).delete(id);
    }
}