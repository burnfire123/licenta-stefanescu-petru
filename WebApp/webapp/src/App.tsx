import { useEffect, useState } from 'react';
import './App.css';
import { PartyComponent } from './components/Party/PartyComponent';

function App() {
  const [image, setImage] = useState('');
  useEffect(() => {
    const fetchData = async ()=>{
      await fetch("./assets/USR.png").then(res => res.blob()).then(res=>{
        const reader = new FileReader();
        reader.onloadend = () => {
          setImage(reader.result as string);
        };
        reader.readAsDataURL(res);
      });
    }
    fetchData();
  }, []);
  return (
    <div className="App">
      <PartyComponent party={{name: "USR", image: image}} />
    </div>
  );
}

export default App;
