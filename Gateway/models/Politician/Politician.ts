import { Column, ManyToOne, Entity as TypeOrmEntity } from "typeorm";
import Entity, { EntityId } from "../Entity";
import Party from "../Party/Party";

@TypeOrmEntity()
export default class Politician extends Entity {
    @Column({
        type: "text",
        nullable: false
    })
    name: string;
    @Column({
        type: "text",
        nullable: false
    })
    image: string;
    constructor(id: EntityId, name: string, image: string) {
        super(id);
        this.name = name;
        this.image = image;
    }
}