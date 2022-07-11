import { EntityManager } from "typeorm";
import Politician from "../models/Politician/Politician";
import Validator from "../models/Validator";
import TypeORMRepo from "./TypeORMRepo";

export default class PoliticianRepo extends TypeORMRepo<Politician> {
    constructor(entityManager: EntityManager, validator: Validator<Politician>) {
        super(entityManager, Politician, validator);
    }
}