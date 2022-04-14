import "mocha";
import initConstants from "../constants";
import runUnitTests from "./unit/index";

function runTests(){
    initConstants();
    runUnitTests();
}

runTests();