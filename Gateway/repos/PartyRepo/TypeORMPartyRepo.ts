import { EntityManager } from "typeorm";
import Party from "../../models/Party/Party";
import Validator from "../../models/Validator/Validator";
import TypeORMRepo from "../TypeORMRepo";
import PartyRepo from "./PartyRepo";

export default class TypeORMPartyRepo extends TypeORMRepo<Party> implements PartyRepo {
    constructor(entityManager: EntityManager, validator: Validator<Party>) {
        super(entityManager, Party, validator);
    }
}