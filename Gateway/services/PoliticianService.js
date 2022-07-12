"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PoliticianBuilder_1 = __importDefault(require("../models/Politician/PoliticianBuilder"));
class PoliticianService {
    politicianRepo;
    partyRepo;
    constructor(politicianRepo, partyRepo) {
        this.politicianRepo = politicianRepo;
        this.partyRepo = partyRepo;
    }
    async create(name, image) {
        const politician = new PoliticianBuilder_1.default().setName(name).setImage(image).build();
        return this.politicianRepo.create(politician);
    }
    async findById(id) {
        return this.politicianRepo.find(id);
    }
    async findAll() {
        return this.politicianRepo.findAll();
    }
    async update(id, name, image) {
        const politician = await this.politicianRepo.find(id);
        if (politician) {
            politician.name = name;
            politician.image = image;
        }
        return this.politicianRepo.update(politician);
    }
}
exports.default = PoliticianService;
