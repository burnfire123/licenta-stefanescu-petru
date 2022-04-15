import chai, { expect } from 'chai';
import Party from '../../models/Party/Party';
import PartyValidator from '../../models/Party/PartyValidator';
import Politician from '../../models/Politician/Politician';
import PoliticianValidator from '../../models/Politician/PoliticianValidator';
import PartyRepo from '../../repos/PartyRepo';
import { getConnection} from 'typeorm';
import chaiAsPromised from 'chai-as-promised';
import PoliticianRepo from '../../repos/PoliticianRepo';
import runDomainTests from './models';
import runRepositoryTests from './repos';

chai.use(chaiAsPromised);

export default function runUnitTests() {
    describe('Unit Tests', () => {
        runDomainTests();
        runRepositoryTests();
    });
}