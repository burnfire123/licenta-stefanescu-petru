"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Entity_1 = __importDefault(require("../Entity"));
const Party_1 = __importDefault(require("../Party/Party"));
const Politician_1 = __importDefault(require("../Politician/Politician"));
const typeorm_1 = require("typeorm");
let Membership = class Membership extends Entity_1.default {
    politician;
    party;
    startDate;
    endDate;
    active;
    constructor(id, politician, party, startDate, endDate, active = true) {
        super(id);
        this.politician = politician;
        this.party = party;
        this.startDate = startDate;
        this.endDate = endDate;
        this.active = active;
    }
};
__decorate([
    (0, typeorm_1.OneToMany)(type => Politician_1.default, politician => politician.memberships),
    __metadata("design:type", Politician_1.default)
], Membership.prototype, "politician", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(type => Party_1.default, party => party.memberships),
    __metadata("design:type", Party_1.default)
], Membership.prototype, "party", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "date"
    }),
    __metadata("design:type", Date)
], Membership.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "date"
    }),
    __metadata("design:type", Date)
], Membership.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "bit"
    }),
    __metadata("design:type", Boolean)
], Membership.prototype, "active", void 0);
Membership = __decorate([
    (0, typeorm_1.Entity)(),
    __metadata("design:paramtypes", [Object, Politician_1.default, Party_1.default, Date, Date, Boolean])
], Membership);
exports.default = Membership;
