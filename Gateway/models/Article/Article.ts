import Entity, { EntityId } from "../Entity";
import { Entity as TypeOrmEntity } from "typeorm";

@TypeOrmEntity()
export default class Article extends Entity{
    title: string;
    constructor(id: EntityId, title: string) {
        super(id);
        this.title=title;
    }
}