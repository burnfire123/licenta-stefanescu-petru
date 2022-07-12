"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PartyBuilder_1 = __importDefault(require("../models/Party/PartyBuilder"));
class PartyService {
    partyRepo;
    politicianRepo;
    constructor(partyRepo, politicianRepo) {
        this.partyRepo = partyRepo;
        this.politicianRepo = politicianRepo;
    }
    async create(name, image) {
        const party = new PartyBuilder_1.default().setName(name).setImage(image).build();
        return this.partyRepo.create(party);
    }
    async findById(id) {
        return this.partyRepo.find(id);
    }
    async findAll() {
        return this.partyRepo.findAll();
    }
    async update(id, name, image) {
        const party = await this.findById(id);
        if (party) {
            party.name = name;
            party.image = image;
        }
        return this.partyRepo.update(party);
    }
}
exports.default = PartyService;
