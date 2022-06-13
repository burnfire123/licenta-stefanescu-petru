import { Column, ManyToMany, PrimaryGeneratedColumn, Entity as TypeOrmEntity } from 'typeorm';
import Entity, { EntityId } from '../Entity';

@TypeOrmEntity()
export default class Party extends Entity {
    @Column({
        type: 'varchar',
        length: 255,
        nullable: false
    })
    name: string;
    @Column({
        type: 'blob',
        nullable: true
    })
    image: string;
    constructor(id: EntityId, name: string, image: string) {
        super(id);
        this.name = name;
        this.image = image;
    }
}