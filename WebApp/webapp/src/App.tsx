import './App.css'
import { BrowserRouter, Switch, Route, Link, Redirect } from "react-router-dom";
import { LoginPage } from './pages/Login/LoginPage';
import { HomePage } from './pages/Home/HomePage';

function App() {
  const isUserAuthenticated = function () {
    return localStorage.getItem("token");
  }
  return <BrowserRouter>
    <div>
      <Switch>
        <Route path="/login">
          <LoginPage/>
        </Route>
        <Route path="/home">
          <HomePage/>
        </Route>
        <Route path="/">
          {isUserAuthenticated() ? <Redirect to="/home"/> : <Redirect to="/login"/>}
        </Route>
      </Switch>
    </div>
  </BrowserRouter>
}

export default App;
