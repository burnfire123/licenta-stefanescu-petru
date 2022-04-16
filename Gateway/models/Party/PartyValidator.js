"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CustomError_1 = __importDefault(require("../Error/CustomError"));
class PartyValidator {
    validate(party) {
        if (!party.name) {
            throw new CustomError_1.default('Party name is required', 400);
        }
        if (!party.image) {
            throw new CustomError_1.default('Party image is required', 400);
        }
    }
}
exports.default = PartyValidator;
