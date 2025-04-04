import React, { memo, useEffect, useRef } from "react";
import "./index.scss"
import StarRating from "../StarRating";
import { FocusableTextButton } from "../textButton";
import { FocusableButton } from "../button";
import playIcon from "../../../src/assets/credoAssets/play.png";
import { useNavigate } from "react-router-dom";

const Banner = (props) => {


  const bannerData = props;
  const amount = bannerData?.listData?.price?.price != null ? bannerData?.listData?.price?.price : "";
  console.log(bannerData,"bannerData");
  const navigate = useNavigate();

  const clickHandler = () => {
    // navigate(`/${videoType}Details`, {
    //   state: {
    //     id: listData?.id,
    //     type: videoType,
    //   },
    // });

    console.log("clickHandler")
    navigate("/player", {
      state: {
        playerType:"movie",
        playerData:{url:props?.listData?.trailer,isFullscreenPlayer:true},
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
      {props?.listData?.subscription_type == "free" ? 
      <FocusableButton className="watchNowBtn" onClick={clickHandler}>
          <img src={playIcon} alt="" className="watchNowBtnPlayIcon"/>{ `Watch Now `}
        </FocusableButton> :<FocusableButton className="watchNowBtn" onClick={()=>{}}>
          <img src={playIcon} alt="" className="watchNowBtnPlayIcon"/>{ `Watch Now for ${amount}`}
        </FocusableButton>}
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
