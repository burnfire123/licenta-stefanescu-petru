import { PrimaryGeneratedColumn } from "typeorm";

export default class Entity{
    @PrimaryGeneratedColumn()
    id: number | undefined;
    constructor(id: number|undefined){
        this.id = id;
    }
}