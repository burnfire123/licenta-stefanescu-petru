import { EntityManager } from "typeorm";
import Membership from "../../models/Membership/Membership";
import Validator from "../../models/Validator/Validator";
import Repo from "../AbstractRepo";
import TypeORMRepo from "../TypeORMRepo";
import MembershipRepo from "./MembershipRepo";

export default class TypeORMMembershipRepo extends TypeORMRepo<Membership> implements MembershipRepo {
    constructor(entityManager: EntityManager, validator: Validator<Membership>) {
        super(entityManager, Membership, validator);
    }
}