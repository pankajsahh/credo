import React, { memo, useEffect, useRef } from "react";
import "./index.scss"
import StarRating from "../StarRating";
import { FocusableTextButton } from "../textButton";
import { FocusableButton } from "../button";
import playIcon from "../../../src/assets/credoAssets/play.png";

const Banner = (props) => {


  const bannerData = props;
  const amount = bannerData?.listData?.price?.price != null ? bannerData?.listData?.price?.price : "";
  console.log(bannerData,"bannerData")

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
      {amount !="" && <FocusableButton className="watchNowBtn" onClick={() => {}}>
          <img src={playIcon} alt="" className="watchNowBtnPlayIcon"/>{ `Watch Now for ${amount}`}
        </FocusableButton> }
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
