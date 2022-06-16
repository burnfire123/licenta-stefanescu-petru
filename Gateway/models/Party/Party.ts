import { Column, Entity as TypeOrmEntity, ManyToOne } from 'typeorm';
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
    @ManyToOne(type => Membership, membership => membership.party)
    memberships: Membership[];
    constructor(id: EntityId, name: string, image: string, memberships: Membership[] = []) {
        super(id);
        this.name = name;
        this.image = image;
        this.memberships = memberships;
    }
}