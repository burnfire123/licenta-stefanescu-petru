import { AfterLoad, Column, Entity as TypeOrmEntity, JoinTable, ManyToMany } from 'typeorm';
import Entity, { EntityId } from '../Entity';
import Membership from '../Membership/Membership';

@TypeOrmEntity()
export default class Party extends Entity {
    @Column({
        type: 'varchar',
        length: 255,
        nullable: false
    })
    name: string;
    @Column({
        nullable: true
    })
    image: string;
    @ManyToMany(type => Membership, membership => membership.party)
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