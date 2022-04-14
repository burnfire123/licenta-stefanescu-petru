import { Column, ManyToOne, Entity as TypeOrmEntity } from "typeorm";
import Entity from "../Entity";
import Party from "../Party/Party";

@TypeOrmEntity()
export default class Politician extends Entity {
    @Column({
        nullable: false
    })
    name: string;
    @Column({
        nullable: false
    })
    image: string;
    currentParty?: Party;
    constructor(id: number | undefined, name: string, image: string, currentParty?: Party) {
        super(id);
        this.name = name;
        this.image = image;
        this.currentParty = currentParty;
    }
}