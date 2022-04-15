"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const Politician_1 = __importDefault(require("../../../models/Politician/Politician"));
const PoliticianValidator_1 = __importDefault(require("../../../models/Politician/PoliticianValidator"));
function runPoliticianTests() {
    describe('Politician entity', () => {
        describe('Creation', () => {
            it('should create a politician', () => {
                const politician = new Politician_1.default(0, 'Klaus Iohannis', 'this should be a blob');
                chai_1.expect(politician.id).to.equal(0);
                chai_1.expect(politician.name).to.equal('Klaus Iohannis');
                chai_1.expect(politician.image).to.equal('this should be a blob');
                chai_1.expect(politician.currentParty).to.be.undefined;
            });
        });
        describe('Validator', () => {
            const validator = new PoliticianValidator_1.default();
            it('should validate a politician', () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', 'this should be a blob');
                chai_1.expect(() => validator.validate(politician)).to.not.throw();
            });
            it('should not validate a politician without a name', () => {
                const politician = new Politician_1.default(undefined, '', 'this should be a blob');
                chai_1.expect(() => validator.validate(politician)).to.throw();
            });
            it('should not validate a politician without an image', () => {
                const politician = new Politician_1.default(undefined, 'Klaus Iohannis', '');
                chai_1.expect(() => validator.validate(politician)).to.throw();
            });
        });
    });
}
exports.default = runPoliticianTests;
