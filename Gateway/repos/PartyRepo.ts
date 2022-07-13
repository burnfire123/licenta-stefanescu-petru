import { EntityManager } from "typeorm";
import Party from "../models/Party/Party";
import Validator from "../models/Validator";
import Repo from "./AbstractRepo";
import TypeORMRepo from "./TypeORMRepo";

export default class PartyRepo extends TypeORMRepo<Party> implements Repo<Party> {
    constructor(entityManager: EntityManager, validator: Validator<Party>) {
        super(entityManager, Party, validator);
    }
}