"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PoliticianBuilder_1 = __importDefault(require("../../../../models/Politician/PoliticianBuilder"));
describe('PoliticianBuilder', () => {
    it('Should return a Politician', () => {
        const party = new PoliticianBuilder_1.default()
            .setId(1)
            .setName('Politician 1')
            .setImage('image.png')
            .setMemberships([])
            .build();
        expect(party.id).toBe(1);
        expect(party.name).toBe('Politician 1');
        expect(party.image).toBe('image.png');
        expect(party.memberships).toEqual([]);
    });
});
