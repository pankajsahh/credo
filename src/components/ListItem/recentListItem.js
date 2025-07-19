import React, { memo, useEffect } from "react";
import "./index.scss";
import placeholder from "../../assets/image/placeholder.svg";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import { useNavigate } from "react-router-dom";

const RecentListItem = ({ listData, focusHandler, isFocused, itemIndex }) => {
  let cardWidth = 191;
  let watchedTime = listData?.seconds;
  let totalTime = listData?.duration;
  let watchPercentage =
    isNaN(watchedTime) || isNaN(totalTime) || totalTime === 0
      ? 0
      : watchedTime / totalTime;
  watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
  const navigate = useNavigate();
  const { ref, focused, focusSelf } = useFocusable({
    onFocus: (props) => {
      focusHandler(props, itemIndex);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });
  const clickHandler = () => {
    return;
    navigate(`/videoDetails`, {
      state: {
         ...listData
      },
    });
    console.log("clickHandler")
    // navigate("/player", {
    //   state: {
    //     playerType:"movie",
    //     playerData:{url:listData?.trailer,isFullscreenPlayer:true},
    //   },
    // });
  };
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, [focusSelf]);
  let boxwidth = 191;
  let boxheight = 136;
  return (
    <div
      ref={ref}
      className={`list-item recent ${focused ? "focused" : ""}`}
      onClick={clickHandler}
      style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
    >
      <img
        width={boxwidth} //focused ?232: 191}
        height={boxheight} //focused?170:136}
        src={listData?.thumbnail || placeholder}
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

export default memo(RecentListItem);
