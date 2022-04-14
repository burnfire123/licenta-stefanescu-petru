"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("mocha");
const index_1 = __importDefault(require("./unit/index"));
function runTests() {
    index_1.default();
}
runTests();
