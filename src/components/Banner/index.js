import React, { memo, useEffect, useRef } from "react";
import "./index.scss";
import StarRating from "../StarRating";
import { FocusableTextButton } from "../textButton";
import { FocusableButton } from "../button";
import playIcon from "../../../src/assets/credoAssets/play.png";
import { useNavigate } from "react-router-dom";
import { getlocaliseText } from "../../utils/localisation";

const Banner = (props) => {
  const bannerData = props;
  const amount =
    bannerData?.listData?.price?.price != null
      ? bannerData?.listData?.price?.price
      : "";
  console.log(bannerData, "bannerData");
  const navigate = useNavigate();

  const clickHandler = () => {
    // navigate(`/${videoType}Details`, {
    //   state: {
    //     id: listData?.id,
    //     type: videoType,
    //   },
    // });

    console.log("clickHandler");
    navigate("/player", {
      state: {
        playerType: "movie",
        playerData: { url: props?.listData?.trailer, isFullscreenPlayer: true },
      },
    });
  };

  return (
    <div className="banner-parentDiv">
      <div className="banner-heading">{bannerData?.listData?.title?.en}</div>
      <div className="banner-description">
        {bannerData?.listData?.description?.en}
      </div>
      {/* <div className="banner-rating">
        <StarRating rating={4} />
      </div> */}
      <div className="banner-buttons">
      

        {props?.listData?.subscription_type == "free" ? (
          <FocusableButton
            isFocused={false}
            className={`watchNowBtn`}
            focusKey={"watchNow"}
            onClick={async () => {
              // set player data
              try {
                const response = await axios.get(
                  `${CONSTANTS.BASE_URL}/v0/app/video/${location.state?._id}`,
                  {
                    headers: {
                      Authorization: `Bearer ${token}`,
                      "Accept-Language": getLanguage(),
                    },
                  }
                );
                console.log(response);
                return response.data;
              } catch (error) {
                console.error("Error fetching video content data:", error);
                return null;
              }
              console.log(pageData?.watch_time, ":");
              navigate("/player", {
                state: {
                  playerType: "movie",
                  playerData: pageData,
                  resumeFrom: pageData?.watch_time,
                },
              });
            }}
          >
            {getlocaliseText("watchNow", "Watch Now")}&nbsp;{" "}
            {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                fill="currentColor"
                className="bi bi-play"
                viewBox="0 0 16 16"
              >
                <path d="M10.804 8 5 4.633v6.734zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696z" />
              </svg>
            }{" "}
          </FocusableButton>
        ) : (
          <FocusableButton className="watchNowBtn" onClick={() => {}}>
            <img src={playIcon} alt="" className="watchNowBtnPlayIcon" />
            {`Watch Now for ${amount}`}
          </FocusableButton>
        )}
         <FocusableButton
            isFocused={false}
            className={`trailerBtn`}
            focusKey={"trailer"}
            onClick={async () => {
              // set player data
              console.log(bannerData?.listData?.watch_time, ":");
              navigate("/player", {
                state: {
                  playerType: "trailer",
                  playerData: bannerData?.listData,
                  resumeFrom: bannerData?.listData?.watch_time,
                },
              });
            }}
          >
            {getlocaliseText("trailer", "Trailer")}&nbsp;{" "}
            {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                fill="currentColor"
                className="bi bi-play"
                viewBox="0 0 16 16"
              >
                <path d="M10.804 8 5 4.633v6.734zm.792-.696a.802.802 0 0 1 0 1.392l-6.363 3.692C4.713 12.69 4 12.345 4 11.692V4.308c0-.653.713-.998 1.233-.696z" />
              </svg>
            }{" "}
          </FocusableButton>
        {/* {
          bannerData?.listData?.trailer &&  
          <FocusableTextButton className="CodeSubmit" onClick={() => {}}>
          Trailer
        </FocusableTextButton>
        } */}
      </div>
    </div>
  );
};

export default memo(Banner);
