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
import { setMenuData } from "../../modules/menu/menu.action";
import { useDispatch, useSelector } from "react-redux";
import { getlocaliseText } from "../../utils/localisation";

const Home = () => {
  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/v0/app/content/home`
  );
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const [exitPopup, setExitPopup] = useState(false);
  const [currentSelectedItem, setCurrentSelectedItem] = useState(0);
  const { ref, focusKey } = useFocusable({});
  const listItemRef = useRef();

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
  const categoryListApi = async () => {
    let arr = getlocaliseText("menu", [
      {
        id: 1,
        name: "Home",
        icon: "homeIcon",
        type_id: "home",
      },

      {
        id: 4,
        name: "Account",
        icon: "account",
        type_id: "account",
      },
      {
        id: 5,
        name: "Search",
        icon: "searchIcon",
        type_id: "search",
      },

      {
        id: 6,
        name: "Settings",
        icon: "SettingIcon",
        type_id: "settings",
      },
    ]);

    if (token) {
      try {
        console.log(token, "token token");
        const data = await fetch(`${CONSTANTS.BASE_URL}/v0/app/category`, {
          method: "GET",
          headers: {
            Authorization: `${token}`,
          },
        });
        const result = await data.json();

        result
          ?.map((e) => {
            return {
              id: e?._id,
              name: e?.category_name,
              icon: "",
              type_id: e?.category_name,
            };
          })
          ?.reverse()
          ?.forEach((element) => {
            arr?.splice(1, 0, element);
          });
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    }
    return arr;
  };
  const fetchData = async () => {
    let arr = await categoryListApi();
    dispatch(setMenuData({ menuData: arr }));
  };
  useEffect(() => {
    fetchData();
    document.addEventListener("keydown", onBackBtn);

    return () => {
      document.removeEventListener("keydown", onBackBtn);
    };
  }, []);

  console.log(pageData?.[currentSelectedItem]?.trailer, "players?.trailer");

  return (
    <Fragment>
      {pageData?.[currentSelectedItem]?.trailer && (
        <Player
          videoUrl={pageData?.[currentSelectedItem]?.trailer}
          videodata={pageData?.[currentSelectedItem]}
          fromBanner={true}
        />
      )}
      <div className="home-leftLogo">
        <img src={logo} alt="" className="credoLOGO" />
      </div>
      <FocusContext.Provider value={focusKey}>
        <div ref={ref} className={`home-page`}>
          <Banner listData={pageData?.[currentSelectedItem]} />
          {pageData && (
            <ListContainer
              listData={pageData}
              isFocused={true}
              setCurrentSelectedItem={setCurrentSelectedItem}
            />
          )}
          {error != null && (
            <div className="home-page">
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
            </div>
          )}
          {loading && <Loader />}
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

export default memo(Home);
