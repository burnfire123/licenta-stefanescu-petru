import runPublicationEntityTest from "./Publication";
import runPublicationValidatorTest from "./PublicationValidator";

export default function runPublicationTest() {
    runPublicationEntityTest();
    runPublicationValidatorTest();
}