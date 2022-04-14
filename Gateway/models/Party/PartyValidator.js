"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PartyValidator = /** @class */ (function () {
    function PartyValidator() {
    }
    PartyValidator.prototype.validate = function (party) {
        if (!party.name) {
            throw new Error('Party name is required');
        }
        if (!party.image) {
            throw new Error('Party image is required');
        }
    };
    return PartyValidator;
}());
exports.default = PartyValidator;
