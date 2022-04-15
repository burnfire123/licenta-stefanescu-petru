"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = require("chai");
const Party_1 = __importDefault(require("../../../models/Party/Party"));
const PartyValidator_1 = __importDefault(require("../../../models/Party/PartyValidator"));
function runPartyTests() {
    describe('Party entity', () => {
        describe('Creation', () => {
            it('should create a party', () => {
                const party = new Party_1.default(0, 'USR', 'this should be a blob');
                chai_1.expect(party.name).to.equal('USR');
                chai_1.expect(party.image).to.equal('this should be a blob');
            });
        });
        describe('Validator', () => {
            const validator = new PartyValidator_1.default();
            it('should validate a party', () => {
                const party = new Party_1.default(undefined, 'USR', 'this should be a blob');
                chai_1.expect(() => validator.validate(party)).to.not.throw();
            });
            it('should not validate a party without a name', () => {
                const party = new Party_1.default(undefined, '', 'this should be a blob');
                chai_1.expect(() => validator.validate(party)).to.throw();
            });
            it('should not validate a party without an image', () => {
                const party = new Party_1.default(undefined, 'USR', '');
                chai_1.expect(() => validator.validate(party)).to.throw();
            });
        });
    });
}
exports.default = runPartyTests;
