import { Column, ManyToMany } from 'typeorm';
import Politician from '../../models/Politician/Politician';

export default class Party {
    @Column({
        type: 'varchar',
        length: 255,
        nullable: false
    })
    name: string;
    @Column({
        type: 'varchar',
        length: 255,
        nullable: false
    })
    image: string;
    constructor(name: string, image: string) {
        this.name = name;
        this.image = image;
    }
}