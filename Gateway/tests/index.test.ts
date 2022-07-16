import acquireTestResources from './AcquireTestResources';
import freeTestResources from './FreeTestResources';
import runUnitTests from './unit/index';

describe('Run tests', () => {
    beforeAll(() => {
        return acquireTestResources();
    });
    describe('Run unit tests', () => {
        return runUnitTests();
    });
    afterAll(() => {
        return freeTestResources();
    });
});