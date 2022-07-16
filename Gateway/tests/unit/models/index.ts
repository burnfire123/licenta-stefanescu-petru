import runArticleTest from "./Article";
import runMembershipTest from "./Membership";
import runPartyTest from "./Party";
import runPoliticianTest from "./Politician";
import runPublicationTest from "./Publication";

export default function runModelsTest() {
    describe('Models', () => {
        runPartyTest();
        runArticleTest();
        runPublicationTest();
        runMembershipTest();
        runPoliticianTest();
    });
}