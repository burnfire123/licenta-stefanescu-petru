import runMembershipTests from "./Membership";
import runPartyTests from "./Party";
import runPoliticianTests from "./Politician";

export default function runDomainTests(){
    describe('Domain', () => {
        runPoliticianTests();
        runPartyTests();
        runMembershipTests();
    });
}