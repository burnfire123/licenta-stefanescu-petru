"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class PublicationValidator {
    validate(publication) {
        if (!publication.name) {
            throw new Error("Publication name is required");
        }
        if (!publication.url) {
            throw new Error("Publication url is required");
        }
    }
}
exports.default = PublicationValidator;
