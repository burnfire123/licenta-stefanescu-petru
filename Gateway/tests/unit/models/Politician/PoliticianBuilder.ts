import PoliticianBuilder from "../../../../models/Politician/PoliticianBuilder";

export default function runPoliticianBuilderTest() {
    describe('PoliticianBuilder', () => {
        it('should return a Politician', () => {
            const party = new PoliticianBuilder()
                .setId(1)
                .setName('Politician 1')
                .setImage('image.png')
                .setMemberships([])
                .build();
            expect(party.id).toBe(1);
            expect(party.name).toBe('Politician 1');
            expect(party.image).toBe('image.png');
            expect(party.memberships).toEqual([]);
        });
    });
}