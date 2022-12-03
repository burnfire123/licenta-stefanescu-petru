import { typeorm } from "../../utils/packageHelper.ts";
import Politician from "../../models/Politician/Politician.ts";
import Validator from "../../models/Validator/Validator.ts";
import Repo from "../AbstractRepo.ts";
import TypeORMRepo from "../TypeORMRepo.ts";
import PoliticianRepo from "./PoliticianRepo.ts";
const { EntityManager } = typeorm;

export default class TypeORMPoliticianRepo extends TypeORMRepo<Politician> implements PoliticianRepo  {
    constructor(entityManager: EntityManager, validator: Validator<Politician>) {
        super(entityManager, Politician, validator);
    }
}