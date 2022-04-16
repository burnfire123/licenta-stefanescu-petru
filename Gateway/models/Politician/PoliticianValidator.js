"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CustomError_1 = __importDefault(require("../Error/CustomError"));
class PoliticianValidator {
    validate(entity) {
        if (!entity.name) {
            throw new CustomError_1.default('Politician name is required', 400);
        }
        if (!entity.image) {
            throw new CustomError_1.default('Politician image is required', 400);
        }
    }
}
exports.default = PoliticianValidator;
