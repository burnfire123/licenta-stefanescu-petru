"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Membership_1 = __importDefault(require("./Membership"));
const Party_1 = __importDefault(require("./Party"));
const Politician_1 = __importDefault(require("./Politician"));
function runDomainTests() {
    describe('Domain', () => {
        Politician_1.default();
        Party_1.default();
        Membership_1.default();
    });
}
exports.default = runDomainTests;
