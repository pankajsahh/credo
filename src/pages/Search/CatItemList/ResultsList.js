import "./index.scss";
import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { useNavigate } from "react-router-dom";
import placeholder from "../../../assets/image/placeholder.svg";
import { getLanguage, oldESscrollTo } from "../../../utils/util";
import Loader from "../../../components/Loader";
import {
  selectedLiveCatagory,
  selectedLiveChannel,
  selectedLiveData,
} from "../../../modules/menu/menu.action";
import CONSTANTS from "../../../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
const CatItem = ({
  item,
  focusHandler,
  isFocused,
  itemPosition,
  itemIndex,
}) => {
  let videoType = item.itemType;
  let videoData = item;
  let cardWidth = 180;
  let cardHeight = 128;
  let watchPercentage = Math.max(0, Number(item?.percentage / 100));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { ref, focused, focusSelf } = useFocusable({
    onFocus: (props) => {
      console.log(videoData, "focusedData");
      focusHandler(props);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });

  const clickHandler = async () => {
    navigate(`/videoDetails`, {
      state: {
        ...videoData,
      },
    });
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);

  return (
    <div
      ref={ref}
      className={`list-item ${itemPosition(itemIndex)} ${
        focused ? "focused" : ""
      }`}
      onClick={clickHandler}
    >
      <img
        width={cardWidth}
        height={cardHeight}
        style={{ objectFit: "cover" }}
        src={videoData?.thumbnail}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
        alt="..."
      />
      <div
        style={{ width: cardWidth * watchPercentage + "px" }}
        className="watchedLine"
      ></div>
    </div>
  );
};

const ResultsList = memo(({ searchResults, isFocused }) => {
  const { ref, focusKey } = useFocusable();
  const pageData = searchResults;
  const [displayedItems, setDisplayedItems] = useState([]);
  const [itemsToShow, setItemsToShow] = useState(24);
  const scrollinRef = useRef(null);

  useEffect(() => {
    if (pageData) {
      setDisplayedItems(pageData.slice(0, itemsToShow));
    }
  }, [pageData, itemsToShow]);

  const onRowFocus = useCallback(
    ({ y }) => {
      oldESscrollTo(scrollinRef.current, 0, y);
      if (y + window.innerHeight >= scrollinRef.current.scrollHeight) {
        setItemsToShow((prev) => prev + 24);
      }
    },
    [scrollinRef]
  );

  const itemPositionIdentifier = (Itemindex) => {
    let totalItems = displayedItems.length;
    let itemsInRow = 4; // hard coded
    let yaxis = "top";
    let totalNoOfItemsInBottomArray = totalItems % itemsInRow;
    if (itemsInRow < totalItems) {
      if (totalNoOfItemsInBottomArray == 0) {
        if (Itemindex >= totalItems - itemsInRow) {
          yaxis = "bottom";
        }
      } else {
        if (
          Itemindex >= totalItems - itemsInRow &&
          totalItems - Itemindex <= totalNoOfItemsInBottomArray
        ) {
          yaxis = "bottom";
        }
      }
    }

    if (Itemindex % itemsInRow == 0) {
      return "start " + yaxis;
    } else if ((Itemindex + 1) % itemsInRow == 0) {
      return "end " + yaxis;
    } else {
      return "mid " + yaxis;
    }
  };

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="ResultsListContainer">
        <div ref={scrollinRef} className="CatList">
          {displayedItems?.map((item, index) => (
            <CatItem
              isFocused={isFocused && index == 0 ? true : false}
              key={index}
              item={item}
              itemIndex={index}
              itemPosition={itemPositionIdentifier}
              focusHandler={onRowFocus}
            />
          ))}
        </div>
      </div>
    </FocusContext.Provider>
  );
});

export default ResultsList;
