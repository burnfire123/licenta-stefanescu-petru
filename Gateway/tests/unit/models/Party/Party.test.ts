import Party from "../../../../models/Party/Party";

describe("Party unit test", () => {
  it("Should create a party", () => {
    const party = new Party(1, "Test", "some blob", []);
    expect(party.id).toBe(1);
    expect(party.name).toBe("Test");
    expect(party.image).toBe("some blob");
    expect(party.memberships).toEqual([]);
  });
});
