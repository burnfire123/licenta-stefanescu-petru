import Politician from "../../../../models/Politician/Politician";
import PoliticianValidator from "../../../../models/Politician/PoliticianValidator";

export default function runPoliticianValidatorTest() {
  describe("PoliticianValidator unit test", () => {
    describe("Should validate a politician", () => {
      const politician = new Politician(1, "Test", "some blob", []);
      const validator = new PoliticianValidator();
      const result = validator.validate(politician);
      expect(result).toBeUndefined();
    });
  
    describe("Should not validate a politician with no name", () => {
      const politician = new Politician(1, "", "some blob", []);
      const validator = new PoliticianValidator();
      expect(() => validator.validate(politician)).toThrow();
    });
  
    describe("Should not validate a politician with no image", () => {
      const politician = new Politician(1, "Test", "", []);
      const validator = new PoliticianValidator();
      expect(() => validator.validate(politician)).toThrow();
    });
  });  
}