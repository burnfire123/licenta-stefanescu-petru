import chai from 'chai';
import chaiAsPromised from 'chai-as-promised';
import runDomainTests from './models';
import runRepositoryTests from './repos';
import runServiceTests from './services';

chai.use(chaiAsPromised);

export default function runUnitTests() {
    describe('Unit Tests', () => {
        runDomainTests();
        runRepositoryTests();
        runServiceTests();
    });
}