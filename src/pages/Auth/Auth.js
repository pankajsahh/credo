import React, { Fragment } from "react";
import { useSelector } from "react-redux";
// import "./index.scss";
import Login from "../Login";
import Profile from "../Profile";
import SignUp from "../SignUp";
import Home from "../Home";

const Auth = (props) => {
  const { token } = useSelector((state) => state.auth);
  return <Fragment>{!token ? <SignUp /> : <Home/>}</Fragment>;
};

export default Auth;
