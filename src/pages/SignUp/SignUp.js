import React, { Fragment, useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./index.scss";
import KEY from "../../utils/key";
import { showMenu } from "../../modules/menu/menu.action";
import logo from "../../assets/image/credoHeading.png";
import newEra from "../../assets/image/newEraHeading.png";
import { TextBox } from "../../components/textBox";
import backgroundImage from "../../assets/image/backgroundImage.png";
import {
  useFocusable,
  FocusContext,
  setFocus,
} from "@noriginmedia/norigin-spatial-navigation";
import { FocusableButton } from "../../components/button";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { FocusableTextButton } from "../../components/textButton";
import { setAuthInfo } from "../../modules/auth/auth.action";
const SignUp = ()=> {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const menu = useSelector((state) => state.menu);
  const { ref, focusKey, focusSelf } = useFocusable({
    trackChildren: true,
  });
  // const [loginCode, setLoginCode] = useState("");
  const [userData, setUserData]= useState({
    name: "",
    email:"",
    password:""
  })
  const [error,setError]= useState("")
  // const [Error, setError] = useState(null);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "name") {
  //     const [firstName, ...lastName] = value.split(" ");
  //     setUserData((prevState) => ({
  //       ...prevState,
  //       firstName: firstName || "",
  //       lastName: lastName.join(" ") || "",
  //     }));
  //   } else {
  //     setUserData((prevState) => ({
  //       ...prevState,
  //       [name]: value,
  //     }));
  //   }
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  useEffect(() => {
    focusSelf();
    if (menu.showMenu) {
      dispatch(showMenu({ showMenu: false }));
    }
  }, [menu.showMenu]);

  // const onkeydownOnthisPage = (e) => {
  //   switch (e.keyCode) {
  //     case KEY.ENTER:
  //       // setFocus("submitBtn");
  //       break;
  //     case KEY.BACK:
  //       if (token) {
  //         dispatch(showMenu({ showMenu: true }));
  //         navigate(-1);
  //       }
  //       break;
  //   }
  // };
  // const qrCodeWrapperRef = useRef();
  // const subscriptionUrl = "https://pankajsahh.netlify.app";
  // useEffect(() => {
  //   // const qrcode = new window.QRCode(qrCodeWrapperRef.current);
  //   // qrcode.makeCode(`${subscriptionUrl}`);
  //   document.addEventListener("keydown", onkeydownOnthisPage);
  //   return () => {
  //     document.removeEventListener("keydown", onkeydownOnthisPage);
  //   };
  // }, []);
  const handleSignIn =()=>{
    navigate("/login");
  }
  const handleSubmit = async () => {
    try {
      const [firstName, ...lastName] = userData.name.trim().split(" ");
      const formattedData = {
      firstName: firstName || "",
      lastName: lastName.join(" ") || "",
      email: userData.email,
      password: userData.password,
      };
      const response = await fetch(`${CONSTANTS.BASE_URL}/v0/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData),
      });
      const result = await response.json();
      console.log("Response:", result);
      if(result?.error_message)
      {
        setError(result?.error_message)
      }else{
         let data = { ...result, isLogin: true };
                localStorage.setItem("credo_signup_data", JSON.stringify(data));
                dispatch(setAuthInfo(data));
                console.log(data,"data")
                navigate("/home");
      }
    } catch (error) {
     
      console.error("Error:", error?.error_message);
    }
    // if (response?.status == true) {
    //   let data = { ...response, isLogin: true };
    //   localStorage.setItem("show_tv_login_data", JSON.stringify(data));
    //   dispatch(setAuthInfo(data));
    //   navigate("/home");
    // } else {
    //   setError(response?.message);
    // }
  };
  const popupCallback = (type) => {
    setError("")
  };
  return (
    <div className="signup-container" ref={ref} style={{"backgroundImage":`url(${backgroundImage})`}}>
    <div className="signupImageDiv">
    <img src={logo} className="signup-credoLogo"/>
    <img src={newEra} className="signup-credoLogoSub"/>
    </div>
      <FocusContext.Provider value={focusKey}>
        <div
          style={{ display: "flex", flexDirection: "column" }}
          className="input-wrapper"
        >
        <div className="signup-heading">SIGN UP FOR FREE</div>
          <TextBox
            type="text"
            name="name"
            // focusKey={"CodeInput"}
            className="CodeInput"
            placeholder={"Please enter your name"}
            isFocused={false}
            onChange={handleChange}
            value={userData.name}
            heading="Full name"
          /> 
          <TextBox
            // focusKey={"CodeInput"}
            className="CodeInput"
            placeholder={"Please enter your email address"}
            isFocused={false}
            onChange={handleChange}
            type="email"
            name="email"
            value={userData.email}
            heading="Email address"
          /> 
          <TextBox
            // focusKey={"CodeInput"}
            className="CodeInput"
            placeholder={"Please enter password"}
            isFocused={false}
            onChange={handleChange}
            type="password"
            name="password"
            value={userData.password}
            heading="Password"
          /> 
          <FocusableButton
            className="CodeSubmit"
            // focusKey={"submitBtn"}
            onClick={handleSubmit}
          >
            Submit
          </FocusableButton>
          <div className="signup-alreadyAccount">
          Already have an account ? 
          <FocusableTextButton
           className="CodeSubmit"
          //  focusKey={"submitBtn"}
           onClick={handleSignIn}>
                      Sign In
          </FocusableTextButton> 
          </div>
        </div>
      </FocusContext.Provider>

      {/* <div className="qrcode-container">
        <div className="qrcode-wrapper" ref={qrCodeWrapperRef}></div>
      </div> */}
      {error != "" && (
        <Popup
          message={error}
          title="Error"
          retry="Ok"
          keyDownHandler={popupCallback}
        />
      )}
    </div>
  );
};

export default SignUp;
