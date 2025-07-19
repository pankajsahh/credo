import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import { setPagedata } from "../../modules/page/page.actions";
import {
  setSelectedMenu,
  setLastActiveListItem,
  setMenuMode,

} from "../../modules/menu/menu.action";
import homeIcon from "../../assets/credoAssets/home-icon.png";
import settingIcon from "../../assets/credoAssets/settings-icon.svg";
import searchIcon from "../../assets/credoAssets/search-icon.svg";
import profileIcon from "../../assets/image/navIcons/search.svg";
import largeMenuBackground from "../../assets/image/backgroundImage.png";
import accountsIcon from "../../assets/credoAssets/accounts-icon.svg";
import logo from "../../assets/image/credoHeading.png";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useLocation, useNavigate } from "react-router-dom";
import { getlocaliseText } from "../../utils/localisation";


function MenuItems({ menuClick, isFocused, item, itemIndex }) {
  const { ref, focusSelf, focused } = useFocusable({
    onEnterPress: () => {
      menuClick(item);
    },
  });
  const findIcons = (menuName) => {
    switch (menuName) {
      case "home":
        return homeIcon;
      // case "live":
      //   return liveIcon;
      // case "movies":
      //   return movieIcon;
      // case "series":
      //   return Series;
      // case "favorites":
      //   return loveIcon;
      case "account":
        return accountsIcon;
      case "search":
        return searchIcon;
      case "auth":
        return profileIcon;
      case "settings":
        return settingIcon;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  let menuTitle = getlocaliseText((item?.name.toLowerCase()),item.name);
  if(typeof (menuTitle)!='string'){
    menuTitle = menuTitle.text;
  }
  console.log(menuTitle, "menuTitle");
  return (
    <>
      <li
        role="none"
        key={item.type_id}
        style={itemIndex == 0 ? { marginTop: "50px" } : {}}
        className={`menu-item ${focused ? "active" : ""}`}
        ref={ref}
        tabIndex={0}
        onClick={() => menuClick(item)}
      >
        <div className="LogoCover">
          {findIcons(item.type_id) && (
            <img
              width={48}
              height={48}
              style={
                focused
                  ? {
                      padding: "7px",
                      borderRadius: "10px",
                      color: "#EAA815 !important",
                    }
                  : { padding: "7px", color: "white" }
              }
              src={findIcons(item.type_id)}
              alt={item.type_id}
            />
          )}
        </div>
        <span className={`title ${focused ? "active" : ""}`}>{ menuTitle }</span>
      </li>
    </>
  );
}

function Menu() {
  const dispatch = useDispatch();
  const [settingsTab, setSettingsTab] = useState(false);
  const { ref, focusKey } = useFocusable({
    focusKey: "MENU",
    onFocus: () => {
      dispatch(setMenuMode({ mode: "large" }));
    },
    onBlur: () => {
      if (!settingsTab) {
        dispatch(setMenuMode({ mode: "small" }));
      }
    },
  });
  const { mode, isKeyboardOpen, menuData } = useSelector(
    (state) => state.menu
  );

  const { email } = useSelector((state) => state.auth);

  console.log(email, "email ");

  const navigate = useNavigate();
  const location = useLocation();
  const clickHandler = (menu) => {
    // if (menu.type_id == "settings") {
    //   setSettingsTab(true);
    //   return;
    // }
    if (location.pathname != `/${menu?.type_id}`) {
      dispatch(setSelectedMenu({ selectedMenu: menu?.type_id }));
      dispatch(setLastActiveListItem({ item: "" }));
      dispatch(setPagedata([]));
      navigate(`/${menu?.type_id}`, {
        state: {
          PageType: menu?.type_id,
          categoryId: menu?.id,
        },
      });
    }
  };

  console.log(menuData, "menuData menuData");
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className={`menu-container small `}>
        <ul
          className={`menu-list ${mode}`}
          style={
            mode == "large"
              ? {
                  top: isKeyboardOpen ? "200px" : "0px",
                  backgroundImage: `url(${largeMenuBackground})`,
                }
              : { top: isKeyboardOpen ? "200px" : "80px" }
          }
        >
        
          {mode == "large" && (
            <div className="circle-info">
              <div className="circle">{email?.[0]?.toUpperCase()}</div>
              <div>
                {/* <div className="info-name">Michael</div> */}
                <div className="info-email">{email}</div>
              </div>
            </div>
          )}
          {settingsTab && <div className="SettingText">Settings</div>}
          {settingsTab && mode == "large" && (
            <div className="RepArrow">
              <img width={32} height={42} src={LeftArrow} alt="LeftArrow" />
            </div>
          )}
          {!settingsTab &&
            menuData?.length &&
            menuData.map((item, index) => {
              if (mode == "small" && item.icon != "") {
                return (
                  <MenuItems
                    itemIndex={index}
                    key={item.type_id}
                    item={item}
                    isFocused={location.pathname == `/${item.type_id}`}
                    menuClick={clickHandler}
                  />
                );
              } else if (mode == "large") {
                return (
                  <MenuItems
                    itemIndex={index}
                    key={item.type_id}
                    item={item}
                    isFocused={location.pathname == `/${item.type_id}`}
                    menuClick={clickHandler}
                  />
                );
              }
            })}
          
        </ul>
        {mode == "large" && (
          <div className="menu-largeLogo">
            <img src={logo} alt="" className="credoLOGO" />
          </div>
        )}
      </div>
    </FocusContext.Provider>
  );
}

export default Menu;
