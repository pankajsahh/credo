import React, { Fragment, useCallback, useEffect, useState } from "react";
import "./index.scss";
import Loader from "../../components/Loader";
import CONSTANTS from "../../utils/constant";
import placeholder from "../../assets/image/placeholder.svg";
import loveIcon from "../../assets/image/navIcons/love.svg";
import usePageData from "../../helpers/pageApi";
import List from "../../components/List";
import {
  FocusContext,
  setFocus,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import {
  formatTimeHHMM,
  getLanguage,
  getParentalLock,
  oldESscrollTo,
} from "../../utils/util";
import { FocusableButton } from "../../components/button";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import { getlocaliseText } from "../../utils/localisation";
import Popup from "../../components/Popup";
import RestrictedContentPopup from "../../components/Popup/RestrictedContentPopup";

const MovieDetailsPage = () => {
  const { ref, focusKey } = useFocusable({
    trackChildren: true,
    saveLastFocusedChild: true,
  });
  let location = useLocation();
  const { token } = useSelector((state) => state.auth);
  const pageData = location.state || {};
  // const youMayLike = usePageData(`${CONSTANTS.BASE_URL}/movie/recommended`);
  const navigate = useNavigate();
  let watchPercentage =
    isNaN(pageData?.watch_time) ||
    isNaN(pageData?.duration) ||
    pageData?.duration === 0
      ? 0
      : pageData.watch_time / pageData?.duration;
  watchPercentage = Math.min(Math.max(watchPercentage, 0), 1);
  let listData = []//youMayLike?.pageData;
  const onRowFocus = useCallback(
    ({ y, height }, trayIndex) => {
      oldESscrollTo(ref.current, 0, y);
    },
    [ref]
  );
  console.log(pageData, location, "pageData");

  let ContentMetadata = [];
  if (pageData?.duration) {
    ContentMetadata.push(pageData?.duration);
  }
  if (pageData?.publish_year) {
    ContentMetadata.push(pageData?.publish_year);
  }
  if (pageData?.category?.category_name) {
    ContentMetadata.push(pageData?.category?.category_name);
  }
  if (pageData?.age_rating) {
    ContentMetadata.push(pageData?.age_rating);
  }

  console.log(pageData, "pageData");
  let expireText = "";
  if (pageData?.expiryDate) {
    const dateObj = new Date(json.expiryDate);
    const dateStr = dateObj.toLocaleDateString(undefined, {
      dateStyle: "long",
    });
    const timeStr = dateObj.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
    expireText = `${langStrings.willExpire} ${dateStr} ${langStrings.at} ${timeStr}`;
  }

  return (
    <>
      <img
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          mixBlendMode: "overlay",
        }}
        src={pageData?.thumbnail || placeholder}
        className="movie-details-banner"
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = placeholder;
        }}
        loading="lazy"
      />
      <FocusContext.Provider value={focusKey}>
        <div
          ref={ref}
          style={{
            background: "transparent",
          }}
          className="movie-details-page"
        >
          <div className="movie-details-container">
            <div className="Information">
              <div className="basicInfo">
                <div className="header">
                  <div className="title">{pageData?.title[getLanguage()]}</div>
                  <div className="subtitle">
                    {ContentMetadata?.map((item, index) => {
                      if (index == 0) {
                        return item;
                      }
                      return " | " + item;
                    })}
                  </div>
                </div>

                <div className="description">
                  {pageData?.description[getLanguage()]}
                </div>
             
                {expireText && (
                  <div className="expireText">
                    {getlocaliseText("willExpire", "This content will expire")}{" "}
                    {expireText}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="you-may-like-container">
            {listData?.length && (
              <List
                trayClassName="you-may-like-list"
                trayName={getlocaliseText(
                  "youMayLikeTrayTitle",
                  "You may also like"
                )}
                listData={listData}
                focusHandler={onRowFocus}
                isFocused={false}
                trayItemType="YouMayLike"
              />
            )}
          </div>
        </div>
      </FocusContext.Provider>
    </>
  );
};

export default MovieDetailsPage;
