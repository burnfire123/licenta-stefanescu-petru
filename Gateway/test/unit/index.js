"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chai_1 = __importDefault(require("chai"));
const chai_as_promised_1 = __importDefault(require("chai-as-promised"));
const models_1 = __importDefault(require("./models"));
const repos_1 = __importDefault(require("./repos"));
const services_1 = __importDefault(require("./services"));
chai_1.default.use(chai_as_promised_1.default);
function runUnitTests() {
    describe('Unit Tests', () => {
        models_1.default();
        repos_1.default();
        services_1.default();
    });
}
exports.default = runUnitTests;
