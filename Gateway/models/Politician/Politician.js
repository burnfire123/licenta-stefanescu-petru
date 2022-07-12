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
const typeorm_1 = require("typeorm");
const Entity_1 = __importDefault(require("../Entity"));
const Membership_1 = __importDefault(require("../Membership/Membership"));
let Politician = class Politician extends Entity_1.default {
    name;
    image;
    memberships;
    constructor(id, name, image, memberships) {
        super(id);
        this.name = name;
        this.image = image;
        this.memberships = memberships;
    }
    afterLoad() {
        if (!this.memberships) {
            this.memberships = [];
        }
    }
};
__decorate([
    (0, typeorm_1.Column)({
        type: "text",
        nullable: false
    }),
    __metadata("design:type", String)
], Politician.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "text",
        nullable: false
    }),
    __metadata("design:type", String)
], Politician.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(type => Membership_1.default, membership => membership.politician),
    (0, typeorm_1.JoinTable)(),
    __metadata("design:type", Array)
], Politician.prototype, "memberships", void 0);
__decorate([
    (0, typeorm_1.AfterLoad)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Politician.prototype, "afterLoad", null);
Politician = __decorate([
    (0, typeorm_1.Entity)(),
    __metadata("design:paramtypes", [Object, String, String, Array])
], Politician);
exports.default = Politician;
