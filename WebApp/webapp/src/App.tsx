import './App.css'
import { BrowserRouter, Switch, Route, Link } from "react-router-dom";

function App() {

  return <BrowserRouter>
    <div>
      <Switch>
        <Route path="/a">
          <h1>a</h1>
        </Route>
        <Route path="/">
          <h1>default</h1>
        </Route>
      </Switch>
    </div>
  </BrowserRouter>
}

export default App;
