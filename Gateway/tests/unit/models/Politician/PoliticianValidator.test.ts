import Politician from "../../../../models/Politician/Politician";
import PoliticianValidator from "../../../../models/Politician/PoliticianValidator";

describe("PoliticianValidator unit test", () => {
  it("Should validate a politician", () => {
    const politician = new Politician(1, "Test", "some blob", []);
    const validator = new PoliticianValidator();
    const result = validator.validate(politician);
    expect(result).toBeUndefined();
  });

  it("Should not validate a politician with no name", () => {
    const politician = new Politician(1, "", "some blob", []);
    const validator = new PoliticianValidator();
    expect(() => validator.validate(politician)).toThrow();
  });

  it("Should not validate a politician with no image", () => {
    const politician = new Politician(1, "Test", "", []);
    const validator = new PoliticianValidator();
    expect(() => validator.validate(politician)).toThrow();
  });
});
