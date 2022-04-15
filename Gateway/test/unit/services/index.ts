import runPartyServiceTests from "./Party";
import runPoliticianServiceTests from "./Politician";

export default function runServiceTests(){
    describe('Service', function(){
        runPartyServiceTests();
        runPoliticianServiceTests();
    });
}