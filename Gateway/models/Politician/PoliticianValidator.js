"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PoliticianValidator {
    validate(entity) {
        if (!entity.name) {
            throw new Error('Politician name is required');
        }
        if (!entity.image) {
            throw new Error('Politician image is required');
        }
    }
}
exports.default = PoliticianValidator;
