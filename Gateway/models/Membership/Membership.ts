import Entity, { EntityId } from "../Entity";

export default class Membership implements Entity{
    id: EntityId;
    politicianId: number;
    partyId: number;
    startDate?: Date;
    endDate?: Date;
    active: boolean;
    constructor(id: EntityId, politicianId: number, partyId: number, startDate?: Date, endDate?: Date, active: boolean = true){
        this.id = id;
        this.politicianId = politicianId;
        this.partyId = partyId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
}