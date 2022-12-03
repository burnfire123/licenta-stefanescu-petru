import { PrimaryGeneratedColumn } from "npm:typeorm";

export type EntityId = number | undefined;

export default class Entity{
    @PrimaryGeneratedColumn()
    id: EntityId;
    constructor(id: EntityId){
        this.id = id;
    }
}