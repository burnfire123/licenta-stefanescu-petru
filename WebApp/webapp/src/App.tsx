import { useEffect, useState } from 'react';
import './App.css';
import { PartyComponent } from './components/Party/PartyComponent';
import { PoliticianComponent } from './components/Politician/PoliticianComponent';
import PartyEntity from './models/Party/PartyEntity';
import PoliticianEntity from './models/Politician/PoliticianEntity';
import PartyService from './services/PartyService';
import PoliticianService from './services/PoliticianService';

export interface IProps{
  partyService: PartyService,
  politicianService: PoliticianService
}

export function App(props: IProps) {
  const [parties, setParties] = useState(Array<PartyEntity>());
  const [party, setParty] = useState(parties[0]);

  const [politicians, setPoliticians] = useState(Array<PoliticianEntity>());
  const [politician, setPolitician] = useState(politicians[0]);

  useEffect(() => {
    const fetchData = async () => {
      let data = await props.partyService.getParties();
      setParties(data);
      setParty(parties[0]);
      data = await props.politicianService.getPoliticians();
      setPoliticians(data);
      setPolitician(politicians[0]);
    };
    fetchData().catch(console.error);
  }, []);
  return (
    <div className="App">
      <div>
        <h1>Partide</h1>
        <select onChange={(e)=>{
          setParty(parties.find(p=>p.id===parseInt(e.target.value))??parties[0]);
        }}
        defaultValue={0}>
          <option disabled value={0}>Selectează un partid</option>
          {parties.map(p => <option value={p.id} key={p.id}>{p.name}</option>)}
        </select>
        {party && <PartyComponent party={party}/>}
      </div>
      <div>
        <h1>Politicieni</h1>
        <select onChange={(e)=>{
          setPolitician(politicians.find(p=>p.id===parseInt(e.target.value))??politicians[0]);
        }}
        defaultValue={0}>
          <option disabled value={0}>Selectează un politician</option>
          {politicians.map(p => <option value={p.id} key={p.id}>{p.name}</option>)}
        </select>
        {politician && <PoliticianComponent politician={politician}/>}
      </div>
    </div>
  );
}

export default App;
