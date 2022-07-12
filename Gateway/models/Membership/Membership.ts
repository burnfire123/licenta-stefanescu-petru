import Entity, { EntityId } from "../Entity";
import Party from "../Party/Party";
import Politician from "../Politician/Politician";
import { Column, Entity as TypeOrmEntity } from "typeorm";

@TypeOrmEntity()
export default class Membership extends Entity{
    politician: Politician;
    party: Party;
    @Column({
        type: "date"
    })
    startDate?: Date;
    @Column({
        type: "date"
    })
    endDate?: Date;
    @Column({
        type: "bit"
    })
    active: boolean;
    constructor(id: EntityId, politician: Politician, party: Party, startDate?: Date, endDate?: Date, active: boolean = true){
        super(id);
        this.politician = politician;
        this.party = party;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
}