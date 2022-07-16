import runPoliticianEntityTest from "./Politician";
import runPoliticianBuilderTest from "./PoliticianBuilder";
import runPoliticianValidatorTest from "./PoliticianValidator";


export default function runPoliticianTest() {
    describe('Politician', () => {
        runPoliticianEntityTest();
        runPoliticianBuilderTest();
        runPoliticianValidatorTest();
    });
}