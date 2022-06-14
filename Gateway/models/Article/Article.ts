import Entity, { EntityId } from "../Entity";
import { Column, Entity as TypeOrmEntity } from "typeorm";

@TypeOrmEntity()
export default class Article extends Entity{
    @Column({
        length: "255"
    })
    title: string;
    @Column("text",{
        array: true
    })
    content: string[];
    constructor(id: EntityId, title: string="", content: string[]=[]) {
        super(id);
        this.title=title;
        this.content=content;
    }
}