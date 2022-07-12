import { Column, ManyToOne, Entity as TypeOrmEntity, OneToMany, ManyToMany, JoinTable, AfterLoad } from "typeorm";
import Entity, { EntityId } from "../Entity";
import Membership from "../Membership/Membership";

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
    @ManyToMany(type => Membership, membership => membership.politician)
    @JoinTable()
    memberships: Membership[];
    constructor(id: EntityId, name: string, image: string, memberships: Membership[]) {
        super(id);
        this.name = name;
        this.image = image;
        this.memberships = memberships;
    }
    @AfterLoad()
    afterLoad() {
        if(!this.memberships) {
            this.memberships = [];
        }
    }
}