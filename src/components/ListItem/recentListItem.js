import React, { memo, useEffect } from "react";
import "./index.scss";
import placeholder from "../../assets/image/placeholder.svg";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import { useNavigate } from "react-router-dom";
import { setPlaybackData } from "../../modules/player/player.actions";
import { useDispatch } from "react-redux";
const RecentListItem = ({ listData, focusHandler, isFocused, itemIndex, }) => {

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
      focusHandler(props,itemIndex);
    },
    onEnterPress: () => {
      clickHandler();
    },
  });
  const clickHandler = () => {
    // navigate(`/${videoType}Details`, {
    //   state: {
    //     id: listData?.id,
    //     type: videoType,
    //   },
    // });

    // console.log("clickHandler")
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

  return (
    <div
      ref={ref}
      className={`list-item recent ${focused ? "focused" : ""}`}
      onClick={clickHandler}
      style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
    >
      <img
        width={focused ?232: 191 }
        height={focused?170:136}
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
// export const FavMovieListItem = memo(
//   ({ listData, focusHandler, isFocused, itemIndex }) => {
//     let videoData = listData;
//     let videoType = "movie";
//     let cardWidth = 193;
//     let watchedTime = videoData.seconds;
//     let totalTime = videoData?.duration;
//     let watchPercentage =
//       isNaN(watchedTime) || isNaN(totalTime) || totalTime === 0
//         ? 0
//         : watchedTime / totalTime;
//     watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
//     const navigate = useNavigate();
//     const { ref, focused, focusSelf } = useFocusable({
//       onFocus: (props) => {
//         focusHandler(props);
//       },
//       onEnterPress: () => {
//         clickHandler();
//       },
//     });
//     const clickHandler = () => {
//       console.log(videoData);
//       navigate(`/${videoType}Details`, {
//         state: {
//           id: videoData.id,
//           type: videoType,
//         },
//       });
//     };
//     useEffect(() => {
//       if (isFocused) {
//         focusSelf();
//       }
//     }, [focusSelf]);

//     return (
//       <div
//         ref={ref}
//         className={`list-item recent ${focused ? "focused" : ""}`}
//         onClick={clickHandler}
//         style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
//       >
//         <img
//           width={cardWidth}
//           height={280}
//           src={videoData?.image || placeholder}
//           onError={({ currentTarget }) => {
//             currentTarget.onerror = null; // prevents looping
//             currentTarget.src = placeholder;
//           }}
//           loading="lazy"
//           alt="..."
//         />
//         <div
//           style={{ width: cardWidth * watchPercentage + "px" }}
//           className="watchedLine"
//         ></div>
//       </div>
//     );
//   }
// );
// export const FavSeriesListItem = memo(
//   ({ listData, focusHandler, isFocused, itemIndex }) => {
//     let videoData = listData;
//     let videoType = "series";
//     let cardWidth = 193;
//     let watchedTime = listData.seconds;
//     let totalTime = videoData?.duration;
//     let watchPercentage =
//       isNaN(watchedTime) || isNaN(totalTime) || totalTime === 0
//         ? 0
//         : watchedTime / totalTime;
//     watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
//     const navigate = useNavigate();
//     const { ref, focused, focusSelf } = useFocusable({
//       onFocus: (props) => {
//         focusHandler(props);
//       },
//       onEnterPress: () => {
//         clickHandler();
//       },
//     });
//     const clickHandler = () => {
//       console.log(listData, "this data");
//       navigate(`/${videoType}Details`, {
//         state: {
//           id: videoData.id,
//           type: videoType,
//         },
//       });
//     };
//     useEffect(() => {
//       if (isFocused) {
//         focusSelf();
//       }
//     }, [focusSelf]);

//     return (
//       <div
//         ref={ref}
//         className={`list-item recent ${focused ? "focused" : ""}`}
//         onClick={clickHandler}
//         style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
//       >
//         <img
//           width={cardWidth}
//           height={280}
//           src={videoData?.image || placeholder}
//           onError={({ currentTarget }) => {
//             currentTarget.onerror = null; // prevents looping
//             currentTarget.src = placeholder;
//           }}
//           loading="lazy"
//           alt="..."
//         />
//         <div
//           style={{ width: cardWidth * watchPercentage + "px" }}
//           className="watchedLine"
//         ></div>
//       </div>
//     );
//   }
// );
// export const FavLiveListItem = memo(
//   ({ listData, focusHandler, isFocused, itemIndex }) => {
//     let videoData = listData;
//     let cardWidth = 193;
//     let watchedTime = videoData.seconds;
//     let totalTime = videoData?.duration;
//     let watchPercentage =
//       isNaN(watchedTime) || isNaN(totalTime) || totalTime === 0
//         ? 0
//         : watchedTime / totalTime;
//     watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
//     const navigate = useNavigate();
//     const { ref, focused, focusSelf } = useFocusable({
//       onFocus: (props) => {
//         focusHandler(props);
//       },
//       onEnterPress: () => {
//         clickHandler();
//       },
//     });
//     const clickHandler = () => {
//       console.log(listData, "this data");
//       navigate(`/live`, {
//         state: {
//           id: videoData.id,
//           code_id: videoData.code_id,
//           type: "live",
//           channelName: videoData?.channel?.name,
//         },
//       });
//     };
//     useEffect(() => {
//       if (isFocused) {
//         focusSelf();
//       }
//     }, [focusSelf]);

//     return (
//       <div
//         ref={ref}
//         className={`list-item recent ${focused ? "focused" : ""}`}
//         onClick={clickHandler}
//         style={{ marginLeft: itemIndex !== 0 ? "10px" : "0px" }}
//       >
//         <img
//           width={cardWidth}
//           height={280}
//           src={videoData?.thumbnail || placeholder}
//           onError={({ currentTarget }) => {
//             currentTarget.onerror = null; // prevents looping
//             currentTarget.src = placeholder;
//           }}
//           loading="lazy"
//           alt="..."
//         />
//         <div
//           style={{ width: cardWidth * watchPercentage + "px" }}
//           className="watchedLine"
//         ></div>
//       </div>
//     );
//   }
// );
export default memo(RecentListItem);
