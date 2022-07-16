import Party from "../../../../models/Party/Party";
import PartyValidator from "../../../../models/Party/PartyValidator";

export default function runPartyValidatorTest() {
  describe("PartyValidator", () => {
    it("Should validate a party", () => {
      const party = new Party(1, "Test", "some blob", []);
      const validator = new PartyValidator();
      const result = validator.validate(party);
      expect(result).toBeUndefined();
    });
  
    it("Should not validate a party with no name", () => {
      const party = new Party(1, "", "some blob", []);
      const validator = new PartyValidator();
      expect(() => validator.validate(party)).toThrow();
    });
  
    it("Should not validate a party with no image", () => {
      const party = new Party(1, "Test", "", []);
      const validator = new PartyValidator();
      expect(() => validator.validate(party)).toThrow();
    });
  });
  
}