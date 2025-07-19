import React, { useState, useEffect, useRef, Fragment } from "react";
import { useDispatch } from "react-redux";
import { setAuthInfo } from "../../modules/auth/auth.action";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { FocusableButton } from "../../components/button";
import { getlocaliseText } from "../../utils/localisation";
import backgroundImage from "../../assets/image/backgroundImage.png";
import { getLanguage, setLanguage } from "../../utils/util";

import { FocusableCircle } from "../../components/FocusableCircle";
import usePageData from "../../helpers/pageApi";
const LanguageSetter = () => {
  let [currentLanguage, setCurrentLanguage] = useState(getLanguage());

  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/v0/app/language`
  );

  return (
    <div className="LangContainer">
      <div className="Title">
        {getlocaliseText("ChangeLanguageText", "Language")}
      </div>
      <div>
        {pageData?.map((item, index) => {
          return (
            <div key={item.name + index} className="languageSelectorDiv">
              <div className="languageSelectorImageDiv">
                {/* <img src={item?.src} className="flag-image" /> */}
                <div className="countryName">{item?.name}</div>
              </div>
              <FocusableCircle
                selectedCircle={currentLanguage == item?.code}
                isFocused={currentLanguage == item?.code}
                onClick={() => {
                  setCurrentLanguage(item?.code);
                }}
              />
            </div>
          );
        })}
      </div>
      <FocusableButton
        className="SaveLanguage"
        onClick={setLanguage(currentLanguage)}
      >
        Save Language
      </FocusableButton>
    </div>
  );
};

const Profile = (props) => {
  const dispatch = useDispatch();
  const [showPopup, setShowPopup] = useState(false);

  const logoutPopupCallback = (type) => {
    switch (type) {
      case "done":
        localStorage.removeItem("credo_auth_data");
        localStorage.removeItem("isLogin");
        dispatch(setAuthInfo(null));
        break;
      case "cancel":
      case "back":
        setShowPopup(false);
        break;
    }
  };

  return (
    <>
      <img
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
        }}
        src={backgroundImage}
        className="movie-details-banner"
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = "";
        }}
        loading="lazy"
      />
      <div className="profile-container">
        <div className="page-content">
          <div
            className="SelectedMenuViewer"
            style={{ background: "transparent" }}
          >
            <LanguageSetter />
          </div>
        </div>
      </div>
      {showPopup ? (
        <Popup
          message={CONSTANTS.MESSAGE.LOGOUT_MESSAGE}
          cancelBtn={CONSTANTS.MESSAGE.NO}
          okBtn={CONSTANTS.MESSAGE.OK}
          keyDownHandler={logoutPopupCallback}
        />
      ) : null}
    </>
  );
};

export default Profile;
