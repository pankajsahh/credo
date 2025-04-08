import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./index.scss";
import CONSTANTS from "../../utils/constant";
import { setPagedata } from "../../modules/page/page.actions";
import {
  setSelectedMenu,
  setLastActiveListItem,
  setMenuMode,
  setMenuData,
  showMenu,
} from "../../modules/menu/menu.action";
import homeIcon from "../../assets/credoAssets/home-icon.png";
import Info from "../../assets/image/navIcons/search.svg";
import Mail from "../../assets/image/navIcons/search.svg";
import Tos from "../../assets/image/navIcons/search.svg";
import LeftArrow from "../../assets/image/navIcons/search.svg";
import liveIcon from "../../assets/image/navIcons/live.svg";
import loveIcon from "../../assets/image/navIcons/love.svg";
import movieIcon from "../../assets/image/navIcons/movie.svg";
import Series from "../../assets/image/navIcons/tve.svg";
import settingIcon from "../../assets/credoAssets/settings-icon.svg";
import searchIcon from "../../assets/credoAssets/search-icon.svg";
import profileIcon from "../../assets/image/navIcons/search.svg";
import largeMenuBackground from "../../assets/image/backgroundImage.png"
import accountsIcon from "../../assets/credoAssets/accounts-icon.svg";
import logo from "../../assets/image/credoHeading.png";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useLocation, useNavigate } from "react-router-dom";
import BrandLogo from "../../assets/image/navIcons/search.svg";
import BrandLogoSmall from "../../assets/image/navIcons/search.svg";
import { hideSplash } from "../../modules/splash/splash.actions";
import { getlocaliseText } from "../../utils/localisation";

// import { tveIcon } from "../../assets/image/navIcons/tve";

function MenuItems({ menuClick, isFocused, item, itemIndex }) {
  const dispatch = useDispatch();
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
 const { token } = useSelector((state) => state.auth);
     const categoryListApi = async()=>{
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
      console.log(token,"token")
      if(token)
      {
        console.log(token,"token token")
        const data = await fetch(`${CONSTANTS.BASE_URL}/v0/app/category`, {
        method: 'GET',
        headers: {
          'Authorization': `${token}` 
        }
      });
      const result = await data.json();
      
      result?.map((e)=>{
        return {
          id:e?._id,
          name:e?.category_name,
          icon: "",
          type_id: e?.category_name,
        }
      }
    )?.reverse()?.forEach(element => {
      arr?.splice(1,0,element)
    });
      }
      return arr
    }
  

   const fetchData = async () => {
      let arr = await categoryListApi();
      console.log("spash")
      dispatch(setMenuData({ menuData: arr }));
      dispatch(showMenu({ showMenu: true }));
      // setSelectedMenu({ selectedMenu: arr[0].type_id });
      dispatch(hideSplash({ showSplash: false }));
    };

  useEffect(() => {
    fetchData();
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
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
        {
          findIcons(item.type_id) &&  <img
            width={48}
            height={48}
            style={
              focused
                ? {
                    padding: "7px",
                    borderRadius: "10px",
                    color:"#EAA815 !important",
                  }
                : { padding: "7px", color: "white" }
            }
            src={findIcons(item.type_id)}
            alt={item.type_id}
          />
        }
         
        </div>
        <span className={`title ${focused ? "active" : ""}`}>{item.name}</span>
      </li>
    </>
  );
}
function SettingItems({
  menuClick,
  isFocused,
  item,
  itemIndex,
  closeSettings,
}) {
  const { ref, focusSelf, focused } = useFocusable({
    onEnterPress: () => {
      menuClick(item.type_id);
    },
    onArrowPress: (dir) => {
      if (dir == "left") {
        closeSettings();
      }
    },
  });
  const findIcons = (menuName) => {
    switch (menuName) {
      case "terms":
        return Tos;
      case "privacy":
        return Info;
      case "contact":
        return Mail;
      default:
        return null;
    }
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  return (
    <>
      <li
        role="none"
        key={item.type_id}
        style={itemIndex == 0 ? {} : {}}
        className={`menu-item Settings ${focused ? "active" : ""}`}
        ref={ref}
        tabIndex={0}
        onClick={() => menuClick(item.type_id)}
      >
        <div className="LogoCover">
          <img
            width={48}
            height={48}
            style={
              focused
                ? {
                    padding: "7px",
                    color:"#EAA815 !important",
                    borderRadius: "10px",
                  }
                : { padding: "7px", color: "white" }
            }
            src={findIcons(item.type_id)}
            alt={item.type_id}
          />
        </div>
        <span className={`title ${focused ? "active" : ""}`}>{item.name}</span>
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
      if(!settingsTab){
        dispatch(setMenuMode({ mode: "small" }));
      }
    },
  });
  const { mode, isKeyboardOpen, menuData, selectedMenu } = useSelector(
    (state) => state.menu
  );

  const {email} = useSelector(
    (state) => state.auth
  );

  console.log(email,"email ")

  const navigate = useNavigate();
  const location = useLocation();
  const clickHandler = (menu) => {
    if (menu.type_id == "settings") {
      setSettingsTab(true);
      return;
    }
    if (location.pathname != `/${menu?.type_id}`) {
      dispatch(setSelectedMenu({ selectedMenu: menu?.type_id }));
      dispatch(setLastActiveListItem({ item: "" }));
      dispatch(setPagedata([]));
      navigate(`/${menu?.type_id}`, {
        state: {
          PageType: menu?.type_id,
          categoryId:menu?.id
        },
      });
    }
  };
  let settingsTabs = [
    {
      id: 1,
      name: "Terms Of Use",
      icon: "termsIcon",
      type_id: "terms",
    },
    {
      id: 2,
      name: "Privacy Policy",
      icon: "privacyIcon",
      type_id: "privacy",
    },
    {
      id: 3,
      name: "Contact Us",
      icon: "contactIcon",
      type_id: "contact",
    },
  ];

  console.log(menuData,"menuData menuData" )
  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className={`menu-container small `}>
        <ul
          className={`menu-list ${mode}`}
          style={mode == "large" ?{ top: isKeyboardOpen ? "200px" : "0px" , backgroundImage: `url(${largeMenuBackground})`}:{top: isKeyboardOpen ? "200px" : "80px"}}
        >
          {/* <div className="BrandLogo">
            {mode == "large" && (
              <img width={164} height={34} src={BrandLogo} alt="BrandLogo" />
            )}
            {mode == "small" && (
              <img
                width={63}
                height={67}
                src={BrandLogoSmall}
                alt="BrandLogoSmall"
              />
            )}
          </div> */}
          {mode=="large" && 
          <div className="circle-info">
            <div className="circle">{email?.[0]?.toUpperCase()}</div>
            <div>
            {/* <div className="info-name">Michael</div> */}
            <div className="info-email">{email}</div>
            </div>
            </div>}
          {settingsTab && <div className="SettingText">Settings</div>}
          {settingsTab && mode == "large" && (
            <div className="RepArrow">
              <img  width={32} height={42} src={LeftArrow} alt="LeftArrow" />
            </div>
          )}
          {!settingsTab  &&
            menuData?.length &&
            menuData.map((item, index) => {
              if(mode=="small" && item.icon !="" ){
                return (
                <MenuItems
                  itemIndex={index}
                  key={item.type_id}
                  item={item}
                  isFocused={location.pathname == `/${item.type_id}`}
                  menuClick={clickHandler}
                />
              );
              }else if(mode=="large"){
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
          {settingsTab &&
            settingsTabs?.map((item, index) => {
              return (
                <SettingItems
                  itemIndex={index}
                  key={item.type_id}
                  item={item}
                  isFocused={location.pathname == `/${item.type_id}`}
                  menuClick={clickHandler}
                  closeSettings={() => setSettingsTab(false)}
                />
              );
            })}
        </ul>
        {mode=="large" && 
         <div className="menu-largeLogo">
            <img src={logo} alt="" className="credoLOGO"/>
            </div>}
      </div>
    </FocusContext.Provider>
  );
}

export default Menu;