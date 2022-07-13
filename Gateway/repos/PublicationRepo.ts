import { EntityManager } from "typeorm";
import Publication from "../models/Publication/Publication";
import Validator from "../models/Validator";
import Repo from "./AbstractRepo";
import TypeORMRepo from "./TypeORMRepo";

export default class PublicationRepo extends TypeORMRepo<Publication> implements Repo<Publication> {
    constructor(entityManager: EntityManager, validator: Validator<Publication>) {
        super(entityManager, Publication, validator);
    }
}