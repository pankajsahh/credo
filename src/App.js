import React, { useEffect } from "react";
import { HashRouter, Route, Routes, useNavigate } from "react-router-dom";
import Menu from "./components/Menu";
import { useSelector } from "react-redux";
import Auth from "./pages/Auth";
import MovieDetailsPage from "./pages/movieDetailsPage";
import Search from "./pages/Search";
import Home from "./pages/Home";
import Splash from "./pages/Splash/Splash";
import SeriesDetailPage from "./pages/seriesDetailPage";
import Player from "./pages/hlsPlayer/hlsplayer";
import LivePlayer from "./pages/LivePlayer/livePlayer";
import KEY from "./utils/key";
import MoviePage from "./pages/gridPage";
import SeriesPage from "./pages/gridPage";
import Favorites from "./pages/Favorites";
import { setParentalLock, setParentalLockNumber } from "./utils/util";
import Login from "./pages/Login";
import AccountDetail from "./pages/AccountDetail";
import Documentaries from "./pages/Documentaries";
import Movies from "./pages/Movies";
import Profile from "./pages/Profile";
import usePageData from "./helpers/pageApi";
import Setting from "./pages/Setting/Setting";
import MyAccount from "./pages/MyAccount";
import SearchResult from "./pages/searchResult";

export const noMenuRoute = [
  "/auth",
  "/login",
  "/movieDetails",
  "/seriesDetails",
];

const withBackFunctionality = (Component) => {
  return (props) => {
    const navigate = useNavigate();
    const onkeydownOnthisPage = (e) => {
      let key = e.keyCode;
      if (key == KEY.BACK) {
        navigate(-1);
      }
    };

    useEffect(() => {
      document.addEventListener("keydown", onkeydownOnthisPage);
      setParentalLockNumber("1234");
      setParentalLock('true');
      return () => {
        document.removeEventListener("keydown", onkeydownOnthisPage);
      };
    }, []);

    return <Component {...props} />;
  };
};

const ModuleMapper = ({ moduleName }) => {
  switch (moduleName) {
    case "Auth":
      return <Auth />;
    case "Account":
      return <MyAccount />;
    case "MovieDetailsPage":
      return <MovieDetailsPage />;
    case "Search":
      return <Search />;
    case "Home":
      return <Home />;
    case "Documentaries":
      return <Documentaries/>
    case "Movies":
      return <Movies/>
    case "Splash":
      return <Splash />;
    case "Player":
      return <Player />;
    case "Favorites":
      return <Favorites />;
    case "Login":
        return <Login />;
    case "Profile":
          return <Profile />;
    case "searchResult":
          return <SearchResult />;
    default:
      return null;
  }
};

const ModuleMapperWithBack = withBackFunctionality(ModuleMapper);

export default () => {
  const menu = useSelector((state) => state.menu);
  const splash = useSelector((state) => state.splash);
  return (
    <HashRouter>
      {splash.showSplash ? (
        <Splash />
      ) : (
        <>
          {menu?.showMenu && <Menu />}
          <Routes>
           
            <Route
              path="/settings"
              element={<ModuleMapperWithBack moduleName="Profile" />}
              key="Profile"
            /> 
              <Route
              path="/search"
              element={<ModuleMapperWithBack moduleName="Search" />}
              key="search"
            />
             <Route
              path="/searchResult"
              element={<ModuleMapperWithBack moduleName="searchResult" />}
              key="searchResult"
            />
            <Route
              path="/player"
              element={<ModuleMapperWithBack moduleName="Player" />}
              key="player"
            />
            <Route
              path="/account"
              element={<ModuleMapperWithBack moduleName="Account" />}
              key="account"
            />
             <Route
                path="/home"
                element={<ModuleMapperWithBack moduleName="Home" />}
                key="home"
              />
              <Route
                path="/Documentaries"
                element={<ModuleMapperWithBack moduleName="Documentaries" />}
                key="documentaries"
              /> 
              <Route
                path="/Movie"
                element={<ModuleMapperWithBack moduleName="Movies" />}
                key="movies"
              /> 
              <Route
                path="/login"
                element={<ModuleMapperWithBack moduleName="Login" />}
                key="login"
              />
            <Route
              path="/auth"
              element={<ModuleMapperWithBack moduleName="Auth" />}
              key="root"
            />
            <Route
              path="/"
              element={<ModuleMapperWithBack moduleName="Auth" />}
              key="login"
            />  
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </>
      )}
    </HashRouter>
  );
};
