import runPartyRepoTests from "./Party";
import runPoliticianRepoTests from "./Politician";

export default function runRepositoryTests(){
    describe('Repository', () => {
        runPartyRepoTests();
        runPoliticianRepoTests();
    });
}