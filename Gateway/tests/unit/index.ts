import runModelsTest from "./models";
import runRepoTest from "./repos";
import runServiceTest from "./services";

export default function runUnitTests() {
    describe('Unit tests', () => {
        runModelsTest();
        runRepoTest();
        runServiceTest();
    });
}