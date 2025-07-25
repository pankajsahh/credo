import React, { memo, useEffect, useState } from "react";
import "./index.scss";
import { useDispatch, useSelector } from "react-redux";
import { TextBox } from "../../components/textBox";
import Loader from "../../components/Loader";
import searchIcon from "../../assets/image/navIcons/search.svg";
import dropDown from "../../assets/image/dropdown.svg";
import { DropDown } from "../../components/dropDown";
import Keyboard from "../../components/keyboard";
import axios from "axios";
import CONSTANTS from "../../utils/constant";
import { noMenuRoute } from "../../App";
import { showMenu } from "../../modules/menu/menu.action";
import { getlocaliseText } from "../../utils/localisation";
import ResultsList from "./CatItemList/ResultsList";
import { getLanguage } from "../../utils/util";
import { useNavigate } from "react-router-dom";
let searchTimeout = null;
let url = "";
const Search = (props) => {
  const { token } = useSelector((state) => state.auth);
  let navigate = useNavigate();
  let [searchTitle, setSearchTitle] = useState("");
  let [searchTag, setSearchTag] = useState("");
  let [searchDescription, setSearchDescription] = useState("");
  let [selectedEdit, setSelectedEdit] = useState("searchTitle");
  let [searchResults, setSearchResults] = useState([]);
  let [loader, setLoader] = useState(false);
  let [Error, setError] = useState(false);
  const dispatch = useDispatch();
  const handleKeyPressForDescription = (key) => {
    let finalKey = key;
    if (key === "SPACE") {
      finalKey = " ";
    } else if (key === "BACKSPACE") {
      setSearchDescription((desc) => desc.slice(0, -1));
      return;
    }
    setSearchDescription((desc) => {
      let text = desc + finalKey;
      if (text.length >= 3) {
        featchCurrChange(searchTag, text, searchTitle);
      }
      return text;
    });
  };

  const featchCurrChange = async (sTag, sDesc, sTitle) => {
    setLoader(true);
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    searchTimeout = setTimeout(async () => {
      const movieResults = await FindMovieResults(sTag, sDesc, sTitle);
      if (movieResults.length <= 0) {
        setError(true);
        return;
      }
      navigate("/searchResult", {
        state: {
          Results: movieResults,
        },
      });

      setSearchResults(movieResults);
      setLoader(false);
    }, 1000);
  };

  const handleKeyPressForTitle = (key) => {
    let finalKey = key;
    if (key === "SPACE") {
      finalKey = " ";
    } else if (key === "BACKSPACE") {
      setSearchTitle((title) => title?.slice(0, -1));
      return;
    }
    setSearchTitle((title) => {
      let text = title + finalKey;
      return text;
    });
  };
  const onKeyBoardKeyPress = (key) => {
    if (selectedEdit === "searchDescription") {
      handleKeyPressForDescription(key);
    } else {
      handleKeyPressForTitle(key);
    }
    console.log(key, "keypressed");
  };
  const searchPress = () => {
    featchCurrChange(searchTag, searchDescription, searchTitle);
  };

  const FindMovieResults = async (sTag, sDesc, sTitle) => {
    try {
      const encodedQuery = encodeURIComponent(sTitle);
      url = `${
        CONSTANTS.BASE_URL
      }/v0/app/search?query=${encodedQuery}&language=${getLanguage()}&platform=${
        CONSTANTS.device
      }`;
      const response = await axios.get(url, {
        headers: { Authorization: `${token}` },
      });
      console.log(response, "response");
      return response.data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };

  const focustOnOneInputClearALL = (selectedItem) => {
    setSelectedEdit(selectedItem);
  };
  const onTagChange = (label) => {
    setSearchTag(label.label);
    featchCurrChange(label.label, searchDescription, searchTitle);
  };
  useEffect(() => {
    if (noMenuRoute.includes(location.pathname)) {
      dispatch(showMenu({ showMenu: false }));
    } else {
      dispatch(showMenu({ showMenu: true }));
    }
    return () => {
      url = "";
    };
  }, []);
  console.log(searchResults, "searchResults");
  return (
    <div className="search-page">
      <div className="PageTitle">
        <div className={`search-section `}>
          <div className="SearchByTitleContainer">
            <TextBox
              focusKey={"SearchByTitle"}
              className="SearchByTitle"
              placeholder={getlocaliseText(
                "SearchPageBytitelText",
                "Search by Title"
              )}
              isFocused={false}
              value={searchTitle}
              onClick={() => {
                focustOnOneInputClearALL("searchTitle");
              }}
              onChange={setSearchTitle}
              isSearchPage={true}
              type="text"
            />
            <img className="searchIcon" src={searchIcon} alt="searchIcon" />
          </div>
        </div>
      </div>
      <div className="MainSerch">
        <div className="keyBoardContainer">
          <Keyboard
            isFocused={true}
            focusablekey="KEYBOARD"
            onKeyPress={onKeyBoardKeyPress}
            searchPress={searchPress}
          />
        </div>

        {/* <div className="SerchContainer">
          <div className="Results">
            {searchResults.length > 0 && (
              <ResultsList
                isFocused={true} // Adjust logic as needed
                searchResults={searchResults}
              />
            )}
            {loader ? <Loader /> : null}
          </div>
        </div> */}
      </div>
    {Error&&  <div className="SearchErr">
        {getlocaliseText("searchResultNotFound", "No search results found!!")}
      </div>}
    </div>
  );
};

export default memo(Search);
