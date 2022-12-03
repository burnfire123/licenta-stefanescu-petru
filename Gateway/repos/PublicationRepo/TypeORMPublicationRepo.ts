import { typeorm } from "../../utils/packageHelper.ts";
import Publication from "../../models/Publication/Publication.ts";
import Validator from "../../models/Validator/Validator.ts";
import Repo from "../AbstractRepo.ts";
import TypeORMRepo from "../TypeORMRepo.ts";
import PublicationRepo from "./PublicationRepo.ts";
const { EntityManager } = typeorm;

export default class TypeORMPublicationRepo extends TypeORMRepo<Publication> implements PublicationRepo {
    constructor(entityManager: EntityManager, validator: Validator<Publication>) {
        super(entityManager, Publication, validator);
    }
}