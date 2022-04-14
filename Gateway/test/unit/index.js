"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var chai_1 = require("chai");
var Party_1 = __importDefault(require("../../models/Party/Party"));
var PartyValidator_1 = __importDefault(require("../../models/Party/PartyValidator"));
var Politician_1 = __importDefault(require("../../models/Politician/Politician"));
var PoliticianValidator_1 = __importDefault(require("../../models/Politician/PoliticianValidator"));
function runUnitTests() {
    describe('Unit Tests', function () {
        describe('Politician entity', function () {
            describe('Creation', function () {
                it('should create a politician', function () {
                    var politician = new Politician_1.default('Klaus Iohannis', 'this should be a blob');
                    chai_1.expect(politician.name).to.equal('Klaus Iohannis');
                    chai_1.expect(politician.image).to.equal('this should be a blob');
                    chai_1.expect(politician.currentParty).to.be.undefined;
                });
            });
            describe('Validator', function () {
                var validator = new PoliticianValidator_1.default();
                it('should validate a politician', function () {
                    var politician = new Politician_1.default('Klaus Iohannis', 'this should be a blob');
                    chai_1.expect(function () { return validator.validate(politician); }).to.not.throw();
                });
                it('should not validate a politician without a name', function () {
                    var politician = new Politician_1.default('', 'this should be a blob');
                    chai_1.expect(function () { return validator.validate(politician); }).to.throw();
                });
                it('should not validate a politician without an image', function () {
                    var politician = new Politician_1.default('Klaus Iohannis', '');
                    chai_1.expect(function () { return validator.validate(politician); }).to.throw();
                });
            });
        });
        describe('Party entity', function () {
            describe('Creation', function () {
                it('should create a party', function () {
                    var party = new Party_1.default('CDU', 'this should be a blob');
                    chai_1.expect(party.name).to.equal('CDU');
                    chai_1.expect(party.image).to.equal('this should be a blob');
                });
            });
            describe('Validator', function () {
                var validator = new PartyValidator_1.default();
                it('should validate a party', function () {
                    var party = new Party_1.default('USR', 'this should be a blob');
                    chai_1.expect(function () { return validator.validate(party); }).to.not.throw();
                });
                it('should not validate a party without a name', function () {
                    var party = new Party_1.default('', 'this should be a blob');
                    chai_1.expect(function () { return validator.validate(party); }).to.throw();
                });
                it('should not validate a party without an image', function () {
                    var party = new Party_1.default('CDU', '');
                    chai_1.expect(function () { return validator.validate(party); }).to.throw();
                });
            });
        });
    });
}
exports.default = runUnitTests;
