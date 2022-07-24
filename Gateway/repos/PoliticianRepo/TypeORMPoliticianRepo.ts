import { EntityManager } from "typeorm";
import Politician from "../../models/Politician/Politician";
import Validator from "../../models/Validator/Validator";
import Repo from "../AbstractRepo";
import TypeORMRepo from "../TypeORMRepo";
import PoliticianRepo from "./PoliticianRepo";

export default class TypeORMPoliticianRepo extends TypeORMRepo<Politician> implements PoliticianRepo  {
    constructor(entityManager: EntityManager, validator: Validator<Politician>) {
        super(entityManager, Politician, validator);
    }
}