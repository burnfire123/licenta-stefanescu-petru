"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Membership {
    constructor(id, politicianId, partyId, startDate, endDate, active = true) {
        this.id = id;
        this.politicianId = politicianId;
        this.partyId = partyId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
}
exports.default = Membership;
