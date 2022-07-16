import PartyBuilder from "../../../../models/Party/PartyBuilder";

export default function runPartyBuilderTest() {
    describe('PartyBuilder', () => {
        it('Should return a Party', () => {
            const party = new PartyBuilder()
                .setId(1)
                .setName('Party 1')
                .setImage('image.png')
                .setMemberships([])
                .build();
            expect(party.id).toBe(1);
            expect(party.name).toBe('Party 1');
            expect(party.image).toBe('image.png');
            expect(party.memberships).toEqual([]);
        });
    });
}