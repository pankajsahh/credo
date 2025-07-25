import React, { Fragment, useEffect, useState, memo, useRef } from "react";
import "./index.scss";
import KEY from "../../utils/key";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { exit } from "../../utils/generic";
import Loader from "../../components/Loader";
import usePageData from "../../helpers/pageApi";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import ListContainer from "../../components/ListContainer/ListContainer";
import Banner from "../../components/Banner";
import HlsPlayer from "../hlsPlayer";
import Player from "../Player/Player";
import logo from "../../assets/image/credoHeading.png";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const searchResult = () => {
  console.log("searchResult Page Loaded");
  const [exitPopup, setExitPopup] = useState(false);
  const [currentSelectedItem, setCurrentSelectedItem] = useState(0);
  const { token } = useSelector((state) => state.auth);
  const { ref, focusKey } = useFocusable({});
  const listItemRef = useRef();
  const location = useLocation();
  console.log(location, "location");
  const pageData = location?.state?.Results

  console.log(pageData, "pageData");

  const popupCallback = (type) => {
    switch (type) {
      case "done":
        exit();
        break;
      case "cancel":
        if (listItemRef && listItemRef.current) {
          listItemRef.current.focus();
        }
        setExitPopup(false);
        break;
    }
  };
  const onBackBtn = (event) => {
    if (event.keyCode === KEY.BACK) {
      setExitPopup(true);
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", onBackBtn);

    return () => {
      document.removeEventListener("keydown", onBackBtn);
    };
  }, []);

  // CONSTANTS.VIDEOURL =pageData?.[currentSelectedItem]?.trailer;
  console.log(pageData?.[currentSelectedItem]?.trailer, "players?.trailer");

  return (
    <Fragment>
      {pageData?.[currentSelectedItem]?.trailer && (
        <Player
          videodata={pageData?.[currentSelectedItem]}
          videoUrl={pageData?.[currentSelectedItem]?.trailer}
          fromBanner={true}
        />
      )}
      <div className="documentaries-leftLogo">
        <img src={logo} alt="" className="credoLOGO" />
      </div>
      <FocusContext.Provider value={focusKey}>
        <div ref={ref} className={`documentaries-page`}>
          <Banner listData={pageData?.[currentSelectedItem]} />
          {pageData && (
            <ListContainer
              listData={pageData}
              isFocused={true}
              setCurrentSelectedItem={setCurrentSelectedItem}
            />
          )}
          
        
        </div>
      </FocusContext.Provider>{" "}
      *
      {exitPopup ? (
        <Popup
          message={CONSTANTS.MESSAGE.EXIT_MESSAGE}
          cancelBtn={CONSTANTS.MESSAGE.NO}
          okBtn={CONSTANTS.MESSAGE.YES}
          keyDownHandler={popupCallback}
        />
      ) : null}
    </Fragment>
  );
};

export default memo(searchResult);
