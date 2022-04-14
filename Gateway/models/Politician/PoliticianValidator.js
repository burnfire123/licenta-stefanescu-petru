"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PoliticianValidator = /** @class */ (function () {
    function PoliticianValidator() {
    }
    PoliticianValidator.prototype.validate = function (entity) {
        if (!entity.name) {
            throw new Error('Name is required');
        }
        if (!entity.image) {
            throw new Error('Picture is required');
        }
    };
    return PoliticianValidator;
}());
exports.default = PoliticianValidator;
