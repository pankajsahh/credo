import React, { memo, useEffect, useState } from "react";
import { bindActionCreators, compose } from "redux";
import { connect, useDispatch, useSelector } from "react-redux";
import { hideSplash } from "../../modules/splash/splash.actions";
import {
  showMenu,
  setMenuData,
  setSelectedMenu,
} from "../../modules/menu/menu.action";
import {
  setAppConfig,
  setAppLanguage,
} from "../../modules/common/common.actions";
import splashIcon from "../../assets/image/backgroundImage.png";
import CONSTANTS from "../../utils/constant";
import "./index.scss";
import { getlocaliseText } from "../../utils/localisation";
import axios from "axios";
import { getLanguage } from "../../utils/util";

const Splash = (props) => {
  const { token } = useSelector((state) => state.auth);

  const categoryListApi = async () => {
    let arr = getlocaliseText("menu", [
      {
        id: 1,
        name: "Home",
        icon: "homeIcon",
        type_id: "home",
      },
      // {
      //   id: 2,
      //   name: "Documentaries",
      //   icon: "",
      //   type_id: "documentaries",
      // },
      // {
      //   id: 3,
      //   name: "Movies",
      //   icon: "",
      //   type_id: "movies",
      // },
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
    console.log(token, "token");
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

  const getGenricText = async () => {
    try {
      const response = await axios.get( `${CONSTANTS.BASE_URL}/v0/app/translation`);
      window.genrictexts = response?.data?.tv || {};
    } catch (err) {
      window.genrictexts ={};
      console.error("Error fetching generic texts:", err);
    }
  };
  useEffect(() => {
    fetchData();
    getGenricText();
  }, [token]);
  const dispatch = useDispatch();
  const fetchData = async () => {
    let arr = await categoryListApi();
    console.log("spash");
    dispatch(setMenuData({ menuData: arr }));
    dispatch(showMenu({ showMenu: true }));
    // setSelectedMenu({ selectedMenu: arr[0].type_id });
    dispatch(hideSplash({ showSplash: false }));
  };

  const videoEnded = () => {
    dispatch(showMenu({ showMenu: true }));
    dispatch(hideSplash({ showSplash: false }));
    // this.props.hideSplash({ showSplash: false });
  };

  return (
    <div className="splash">
      {/* <video
        id="videoplayer"
        onEnded={videoEnded}
        autoPlay={true}
        preload="auto"
        muted={true}
      /> */}
      <img src={splashIcon} alt="SplashIcon" />
    </div>
  );
};

export default memo(Splash);
