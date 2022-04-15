import Entity from "../Entity";

export default class Membership implements Entity{
    id: number | undefined;
    politicianId: number;
    partyId: number;
    startDate?: Date;
    endDate?: Date;
    active: boolean;
    constructor(id: number | undefined, politicianId: number, partyId: number, startDate?: Date, endDate?: Date, active: boolean = true){
        this.id = id;
        this.politicianId = politicianId;
        this.partyId = partyId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
}