"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Politician_1 = __importDefault(require("../../../../models/Politician/Politician"));
it('should create a Politician entity', () => {
    const politician = new Politician_1.default(1, "Test", "Test", []);
    expect(politician.id).toBe(1);
    expect(politician.name).toBe("Test");
    expect(politician.image).toBe("Test");
    expect(politician.memberships).toEqual([]);
});
