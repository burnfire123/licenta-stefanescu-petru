import { typeorm } from "../../utils/packageHelper.ts";
import Party from "../../models/Party/Party.ts";
import Validator from "../../models/Validator/Validator.ts";
import TypeORMRepo from "../TypeORMRepo.ts";
import PartyRepo from "./PartyRepo.ts";
const { EntityManager } = typeorm;

export default class TypeORMPartyRepo extends TypeORMRepo<Party> implements PartyRepo {
    constructor(entityManager: EntityManager, validator: Validator<Party>) {
        super(entityManager, Party, validator);
    }
}