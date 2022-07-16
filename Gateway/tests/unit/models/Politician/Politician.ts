import Politician from "../../../../models/Politician/Politician";

export default function runPoliticianEntityTest() {
  describe("Politician", () => {
    describe("should create a Politician entity", () => {
      const politician = new Politician(1, "Test", "Test", []);
      expect(politician.id).toBe(1);
      expect(politician.name).toBe("Test");
      expect(politician.image).toBe("Test");
      expect(politician.memberships).toEqual([]);
    });
  });
  
}