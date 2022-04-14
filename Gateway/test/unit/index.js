"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const Party_1 = __importDefault(require("../../models/Party/Party"));
const PartyValidator_1 = __importDefault(require("../../models/Party/PartyValidator"));
const Politician_1 = __importDefault(require("../../models/Politician/Politician"));
const PoliticianValidator_1 = __importDefault(require("../../models/Politician/PoliticianValidator"));
function runUnitTests() {
    describe('Unit Tests', () => {
        describe('Politician entity', () => {
            describe('Creation', () => {
                it('should create a politician', () => {
                    const politician = new Politician_1.default('Klaus Iohannis', 'this should be a blob');
                    chai_1.expect(politician.name).to.equal('Klaus Iohannis');
                    chai_1.expect(politician.image).to.equal('this should be a blob');
                    chai_1.expect(politician.currentParty).to.be.undefined;
                });
            });
            describe('Validator', () => {
                const validator = new PoliticianValidator_1.default();
                it('should validate a politician', () => {
                    const politician = new Politician_1.default('Klaus Iohannis', 'this should be a blob');
                    chai_1.expect(() => validator.validate(politician)).to.not.throw();
                });
                it('should not validate a politician without a name', () => {
                    const politician = new Politician_1.default('', 'this should be a blob');
                    chai_1.expect(() => validator.validate(politician)).to.throw();
                });
                it('should not validate a politician without an image', () => {
                    const politician = new Politician_1.default('Klaus Iohannis', '');
                    chai_1.expect(() => validator.validate(politician)).to.throw();
                });
            });
        });
        describe('Party entity', () => {
            describe('Creation', () => {
                it('should create a party', () => {
                    const party = new Party_1.default('CDU', 'this should be a blob');
                    chai_1.expect(party.name).to.equal('CDU');
                    chai_1.expect(party.image).to.equal('this should be a blob');
                });
            });
            describe('Validator', () => {
                const validator = new PartyValidator_1.default();
                it('should validate a party', () => {
                    const party = new Party_1.default('USR', 'this should be a blob');
                    chai_1.expect(() => validator.validate(party)).to.not.throw();
                });
                it('should not validate a party without a name', () => {
                    const party = new Party_1.default('', 'this should be a blob');
                    chai_1.expect(() => validator.validate(party)).to.throw();
                });
                it('should not validate a party without an image', () => {
                    const party = new Party_1.default('CDU', '');
                    chai_1.expect(() => validator.validate(party)).to.throw();
                });
            });
        });
    });
}
exports.default = runUnitTests;
