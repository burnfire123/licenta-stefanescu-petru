import { useEffect, useState } from 'react';
import './App.css';
import { PartyComponent } from './components/Party/PartyComponent';
import PartyEntity from './models/Party/PartyEntity';
import PartyService from './services/PartyService';

export interface IProps{
  partyService: PartyService
}

export function App(props: IProps) {
  const [parties, setParties] = useState(Array<PartyEntity>());
  const [party, setParty] = useState(parties[0]);
  useEffect(() => {
    const fetchData = async () => {
      const data = await props.partyService.getParties();
      setParties(data);
      setParty(parties[0]);
    };
    fetchData().catch(console.error);
  }, []);
  return (
    <div className="App">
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
  );
}

export default App;
