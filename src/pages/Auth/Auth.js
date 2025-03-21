import React, { Fragment } from "react";
import { useSelector } from "react-redux";
// import "./index.scss";
import Login from "../Login";
import Profile from "../Profile";
import SignUp from "../SignUp";

const Auth = (props) => {
  const { token } = useSelector((state) => state.auth);
  return <Fragment>{!token ? <SignUp /> : <Profile />}</Fragment>;
};

export default Auth;
