import './App.css'
import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";
import { LoginPage } from './pages/Login/LoginPage';
import { HomePage } from './pages/Home/HomePage';
import { LayoutComponent } from './components/LayoutComponent';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';
import { PublicationsPage } from './pages/Publications';
import { CrawlersPage } from './pages/Crawlers';
import { ROUTE_NAMES } from './constants';
import { LearnersPage } from './pages/Learners';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './store';
import { useEffect } from 'react';
import { getCurrentUserThunk } from './store/user.slice';
import { ArticlesPage } from './pages/Articles';

function App() {
  const isUserAuthenticated = function () {
    return localStorage.getItem("token");
  }
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getCurrentUserThunk({}));
  }, [dispatch]);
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
                <Route path={ROUTE_NAMES.publication}>
                  <PublicationsPage/>
                </Route>
                <Route path={ROUTE_NAMES.publications}>
                  <PublicationsPage/>
                </Route>
                <Route path={ROUTE_NAMES.crawler}>
                  <CrawlersPage/>
                </Route>
                <Route path={ROUTE_NAMES.crawlers}>
                  <CrawlersPage/>
                </Route>
                <Route path={ROUTE_NAMES.learner}>
                  <LearnersPage/>
                </Route>
                <Route path={ROUTE_NAMES.learners}>
                  <LearnersPage/>
                </Route>
                <Route path={ROUTE_NAMES.article}>
                  <ArticlesPage/>
                </Route>
                <Route path={ROUTE_NAMES.articles}>
                  <ArticlesPage/>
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
