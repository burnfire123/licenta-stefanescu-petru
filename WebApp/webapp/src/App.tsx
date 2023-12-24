import './App.css'
import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";
import { LoginPage } from './pages/Login/LoginPage';
import { HomePage } from './pages/Home/HomePage';
import { LayoutComponent } from './components/LayoutComponent';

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
        <Route path="/" render={() => {
          console.log(isUserAuthenticated());
          if (isUserAuthenticated()) {
            return <LayoutComponent>
                    <Switch>
                      <Route path="/home">
                        <HomePage/>
                      </Route>
                    </Switch>
                  </LayoutComponent>
          } else {
            return <Redirect to="/login" />;
          }
        }}>
        </Route>
      </Switch>
    </div>
  </BrowserRouter>
}

export default App;
