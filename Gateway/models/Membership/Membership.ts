import Entity, { EntityId } from "../Entity.ts";
import Party from "../Party/Party.ts";
import Politician from "../Politician/Politician.ts";
import { Column, Entity as TypeOrmEntity } from "npm:typeorm";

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