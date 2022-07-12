"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Politician_1 = __importDefault(require("./Politician"));
class PoliticianBuilder {
    parts;
    constructor() {
        this.parts = {
            name: '',
            image: '',
            memberships: []
        };
    }
    setId(id) {
        this.parts.id = id;
        return this;
    }
    setName(name) {
        this.parts.name = name;
        return this;
    }
    setImage(image) {
        this.parts.image = image;
        return this;
    }
    setMemberships(memberships) {
        this.parts.memberships = memberships;
        return this;
    }
    build() {
        return new Politician_1.default(this.parts.id, this.parts.name, this.parts.image, this.parts.memberships);
    }
}
exports.default = PoliticianBuilder;
