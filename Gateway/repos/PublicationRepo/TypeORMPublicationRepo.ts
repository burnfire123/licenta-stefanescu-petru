import { EntityManager } from "typeorm";
import Publication from "../../models/Publication/Publication";
import Validator from "../../models/Validator/Validator";
import Repo from "../AbstractRepo";
import TypeORMRepo from "../TypeORMRepo";
import PublicationRepo from "./PublicationRepo";

export default class TypeORMPublicationRepo extends TypeORMRepo<Publication> implements PublicationRepo {
    constructor(entityManager: EntityManager, validator: Validator<Publication>) {
        super(entityManager, Publication, validator);
    }
}