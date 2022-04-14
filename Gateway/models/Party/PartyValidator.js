"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PartyValidator {
    validate(party) {
        if (!party.name) {
            throw new Error('Party name is required');
        }
        if (!party.image) {
            throw new Error('Party image is required');
        }
    }
}
exports.default = PartyValidator;
