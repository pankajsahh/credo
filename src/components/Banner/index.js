import React, { memo, useEffect, useRef, useState } from "react";
import "./index.scss";
import StarRating from "../StarRating";
import { FocusableTextButton } from "../textButton";
import { FocusableButton } from "../button";
import playIcon from "../../../src/assets/credoAssets/play.png";
import { useNavigate } from "react-router-dom";
import { getlocaliseText } from "../../utils/localisation";
import axios from "axios";
import { useSelector } from "react-redux";
import CONSTANTS from "../../utils/constant";
import Popup from "../Popup";
import { getLanguage } from "../../utils/util";
import usePageData from "../../helpers/pageApi";

const Banner = (props) => {
  const [subscriptionPopup, setSubscriptionPopup] = useState(false);

  const bannerData = props;
  const amount =
    bannerData?.listData?.price?.price != null
      ? bannerData?.listData?.price?.price
      : "";
  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/v0/app/content/${
      bannerData?.listData?._id
    }?language=${getLanguage()}`
  );
  const videoData = usePageData(
    `${CONSTANTS.BASE_URL}/v0/app/video/${
      bannerData?.listData?._id
    }?language=${getLanguage()}`
  );
  console.log(bannerData, "bannerData");
  const navigate = useNavigate();

  let subscribePopupdata = {
    subscriptionPopup1:
      "Watch Carlo Acutis: Roadmap to Reality on Roku — just 3 quick",
    subscriptionPopup2:
      "Sign in at go.watchcredo.com using your Credo account.",
    subscriptionPopup3: "Purchase the film on that page.",
    subscriptionPopup4: "Return to the Credo app on Roku and hit “Watch Now.”",
    subscriptionPopup5: "Enjoy the show!",
    buttonLabel: "Continue",
  };
  const popupCallback = (evnet) => {
    console.log(evnet, "popupCallback");
    setSubscriptionPopup(false);
  };
  function isNotUrl(str) {
    try {
      new URL(str);
      return false; // It's a valid URL
    } catch (e) {
      return true; // It's NOT a valid URL
    }
  }

  let ContentMetadata = [];
  if (bannerData?.listData?.duration) {
    ContentMetadata.push(bannerData?.listData?.duration);
  }
  if (bannerData?.listData?.publish_year) {
    ContentMetadata.push(bannerData?.listData?.publish_year);
  }
  if (bannerData?.listData?.category?.category_name) {
    ContentMetadata.push(bannerData?.listData?.category?.category_name);
  }
  if (bannerData?.listData?.age_rating) {
    ContentMetadata.push(bannerData?.listData?.age_rating);
  }
  let expireText = "";
  if (pageData?.expiryDate) {
    const dateObj = new Date(pageData?.expiryDate);
    const dateStr = dateObj.toLocaleDateString(undefined, {
      dateStyle: "long",
    });
    const timeStr = dateObj.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
    expireText = `${getlocaliseText(willExpire,"willExpire")} ${dateStr} ${getlocaliseText(at,"at")} ${timeStr}`;
  }

  return (
    <>
      <div className="banner-parentDiv">
        <div className="banner-heading">
          {bannerData?.listData?.title?.[getLanguage()]}
        </div>
        <div className="subtitle">
          {ContentMetadata?.map((item, index) => {
            if (index == 0) {
              return item;
            }
            return " | " + item;
          })}
        </div>
        <div className="banner-description">
          {bannerData?.listData?.description?.[getLanguage()]}
        </div>
        {expireText && (
          <div className="expireText">
            {getlocaliseText("willExpire", "This content will expire")}{" "}
            {expireText}
          </div>
        )}
        <div className="banner-buttons">
          <FocusableButton
            isFocused={false}
            className={`watchNowBtn`}
            focusKey={"watchNow"}
            onClick={async () => {
              try {
                if (
                  videoData?.pageData?.subscription_type == "purchase" &&
                  isNotUrl(videoData?.pageData?.content_url)
                )
                  setSubscriptionPopup(true);
                else {
                  navigate("/player", {
                    state: {
                      playerType: "movie",
                      playerData: videoData?.pageData,
                    },
                  });
                }
              } catch (error) {
                setSubscriptionPopup(true);
              }
            }}
          >
            {props?.listData?.subscription_type == "free" ||
            !isNotUrl(videoData?.pageData?.content_url) ? (
              <>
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
                }
              </>
            ) : (
              <>
                <img src={playIcon} alt="" className="watchNowBtnPlayIcon" />{" "}
                {`${getlocaliseText("watchNow", "Watch Now")} ${getlocaliseText(
                  "for",
                  "for"
                )} ${amount}`}
              </>
            )}
          </FocusableButton>

          <FocusableButton
            isFocused={false}
            className={`trailerBtn`}
            focusKey={"trailer"}
            onClick={async () => {
              // set player data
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
        </div>
      </div>
      {subscriptionPopup ? (
        <Popup
          subscribePopupdata={subscribePopupdata}
          title={"Subscribe."}
          okBtn={"okay"}
          keyDownHandler={popupCallback}
        />
      ) : null}
    </>
  );
};

export default memo(Banner);
