import './App.css'
import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";
import { LoginPage } from './pages/Login/LoginPage';
import { HomePage } from './pages/Home/HomePage';
import { LayoutComponent } from './components/LayoutComponent';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';
import { PublicationsPage } from './pages/Publications';
import { CrawlersPage } from './pages/Crawlers';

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
          if (isUserAuthenticated()) {
            return <LayoutComponent>
                    <Switch>
                      <Route exact path="/">
                        <HomePage/>
                </Route>
                {/* First route has param so it doesn't fall to route without id first */}
                <Route path="/publications/:id">
                  <PublicationsPage/>
                </Route>
                <Route path="/publications/">
                  <PublicationsPage/>
                </Route>
                <Route path="/crawlers/:id">
                  <CrawlersPage/>
                </Route>
                <Route path="/crawlers/">
                  <CrawlersPage/>
                </Route>
                      <Route>
                        <NotFoundPage/>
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
