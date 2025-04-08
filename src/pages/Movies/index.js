import React, { Fragment, useEffect, useState, memo, useRef } from "react";
import "./index.scss";
import KEY from "../../utils/key";
import CONSTANTS from "../../utils/constant";
import Popup from "../../components/Popup";
import { exit } from "../../utils/generic";
import Loader from "../../components/Loader";
import usePageData from "../../helpers/pageApi";
import { FocusContext, useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import ListContainer from "../../components/ListContainer/ListContainer";
import Banner from "../../components/Banner";
import HlsPlayer from "../hlsPlayer";
import Player from "../Player/Player";
import logo from "../../assets/image/credoHeading.png";
import { useLocation } from "react-router-dom";


const Movies = () => {
    console.log("Movies Page Loaded")
    const location = useLocation();
        console.log(location,"location")
  const { pageData, loading, error } = usePageData(`${CONSTANTS.BASE_URL}/v0/app/content/category/${location?.state?.categoryId}`);
  const [exitPopup, setExitPopup] = useState(false);
  const [currentSelectedItem, setCurrentSelectedItem] = useState(0);
  const { ref, focusKey } = useFocusable({})
  const listItemRef = useRef();

  console.log(pageData,"Movies Page PageData")
const filteredMovies = pageData?.filter(item => 
    item.category && item.category.category_name === "Movie"
);

console.log(filteredMovies,"filteredMovies");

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
  }

  useEffect(() => {
    document.addEventListener("keydown",  onBackBtn);
    
    return () => {
      document.removeEventListener("keydown", onBackBtn);
    }
  }, []);

  


  // CONSTANTS.VIDEOURL =pageData?.[currentSelectedItem]?.trailer;
  console.log(filteredMovies?.[currentSelectedItem]?.trailer,"players?.trailer")

  return (
    <Fragment>
    {filteredMovies?.[currentSelectedItem]?.trailer  &&  <Player videoUrl={filteredMovies?.[currentSelectedItem]?.trailer} fromBanner={true}/>}
    <div className="Movies-leftLogo">
    <img src={logo} alt="" className="credoLOGO"/>
    </div>
      <FocusContext.Provider value={focusKey}>
        <div ref={ref} className={`Movies-page`}>
        
        <Banner listData={filteredMovies?.[currentSelectedItem]}/>
          {filteredMovies && (
            <ListContainer
            listData={filteredMovies}
            isFocused={true}
            setCurrentSelectedItem={setCurrentSelectedItem}
            />
          )}
          {error != null && <div className="Movies-page">
            <div className={`list-section`}>
              <div
                className="error-message"
                ref={listItemRef}
                data-col={0}
                id="no-data"
                onKeyDown={(e) => keydownHandler(e, null, 0, 0)}
              >
                {" "}
                No data found
              </div>
            </div>
          </div>}
          {loading && <Loader />}
        </div>
      </FocusContext.Provider> *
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


export default memo(Movies);
