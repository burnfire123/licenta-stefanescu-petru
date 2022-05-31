"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Repo {
    constructor(connection, validator) {
        this.connection = connection;
        this.validator = validator;
    }
    delete(id) {
        if (!this.find(id))
            throw new Error(`Party with id ${id} not found`);
    }
}
exports.default = Repo;
