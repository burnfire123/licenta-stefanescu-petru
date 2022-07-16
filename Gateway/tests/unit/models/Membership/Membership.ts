import Membership from "../../../../models/Membership/Membership";
import Party from "../../../../models/Party/Party";
import Politician from "../../../../models/Politician/Politician";

export default function runMembershipEntityTest() {
    describe('Membership entity', () => {
        it('should create a Membership entity', () => {
            //Create a party
            const party = new Party(1, "Test", "Test", []);
            //Create a politician
            const politician = new Politician(1, "Test", "Test", []);
            //Get the start date
            const startDate = new Date();
            //Get the end date
            const endDate = new Date();
            //Create a membership with start date and end date
            const membership = new Membership(1, party, politician, startDate, endDate);
            //Assert that the membership has the correct values
            expect(membership.id).toBe(1);
            expect(membership.party).toEqual(party);
            expect(membership.politician).toEqual(politician);
            expect(membership.startDate).toBe(startDate);
            expect(membership.endDate).toBe(endDate);
        });
    });
}