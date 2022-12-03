import acquireTestResources from './AcquireTestResources.ts';
import freeTestResources from './FreeTestResources.ts';
import runUnitTests from './unit/index.ts';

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