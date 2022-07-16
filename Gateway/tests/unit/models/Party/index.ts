import runPartyEntityTest from "./Party";
import runPartyBuilderTest from "./PartyBuilder";
import runPartyValidatorTest from "./PartyValidator";

export default function runPartyTest() {
    describe('Party', () => {
        runPartyEntityTest();
        runPartyBuilderTest();
        runPartyValidatorTest();
    });
}