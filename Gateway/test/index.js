"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("mocha");
const constants_1 = __importDefault(require("../constants"));
const integration_1 = __importDefault(require("./integration"));
const index_1 = __importDefault(require("./unit/index"));
async function runTests() {
    constants_1.default();
    index_1.default();
    integration_1.default();
}
runTests();
