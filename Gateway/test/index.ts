import "mocha";
import initConstants from "../constants";
import runIntegrationTests from "./integration";
import runUnitTests from "./unit/index";

function runTests(){
    initConstants();
    runUnitTests();
    runIntegrationTests();
}

runTests();