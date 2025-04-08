import React, { useEffect, useState } from 'react'
import "./index.scss"
import { FocusableButton } from '../../components/button'
import { useDispatch } from 'react-redux';
import { showMenu } from '../../modules/menu/menu.action';
import { noMenuRoute } from "../../App";
import Popup from '../../components/Popup';
import CONSTANTS from '../../utils/constant';
import { setAuthInfo } from '../../modules/auth/auth.action';
import { useNavigate } from 'react-router-dom';
const AccountDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [showPopup,setShowPopup]= useState(false)
  //  dispatch(showMenu({ showMenu: true }));
  //  useEffect(() => {
  //   if (noMenuRoute.includes(location.pathname)) {
  //     dispatch(showMenu({ showMenu: false }));
  //   } else {
  //     dispatch(showMenu({ showMenu: true }));
  //   }
  // }, []);
    const logoutPopupCallback = (type) => {
      switch (type) {
        case "done":
          localStorage.removeItem("credo_auth_data");
          localStorage.removeItem("isLogin");
          dispatch(setAuthInfo(null));
          navigate('/login')
          break;
        case "cancel":
        case "back":
          setShowPopup(false);
          break;
      }
    };
  return (
    <div className='account-detail'>
              <FocusableButton
                className="CodeSubmit"
                onClick={()=>{setShowPopup(true)}}
              >
                Log out
              </FocusableButton>
    {showPopup ? (
        <Popup
          message={CONSTANTS.MESSAGE.LOGOUT_MESSAGE}
          cancelBtn={CONSTANTS.MESSAGE.NO}
          okBtn={CONSTANTS.MESSAGE.OK}
          keyDownHandler={logoutPopupCallback}
        />
      ) : null}
   </div>
              
  )
}

export default AccountDetail