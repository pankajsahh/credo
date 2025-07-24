import { getLanguage, toFormatedDate } from "../../utils/util";
import React, { useState } from "react";
import "./index.scss";
import { useSelector } from "react-redux";
import usePageData from "../../helpers/pageApi";
import CONSTANTS from "../../utils/constant";
import { getlocaliseText } from "../../utils/localisation";
import AccountDetail from "../AccountDetail";
import { FocusableButton } from "../../components/button";
const MyAccount = (props) => {
  const auth = useSelector((state) => state.auth);
  const { pageData, loading, error } = usePageData(
    `${CONSTANTS.BASE_URL}/v0/app/transactions`
  );
  let activeUserFreePass;
  console.log(pageData, "pageData");

  return (
    <>
      <div className="my-account-page">
        <h2 className="title">{getlocaliseText("profile", "profile")}</h2>
        <div className="field-wrapper">
          <span className="field-name">{getlocaliseText("name", "name")}:</span>
          <span className="field-value">{auth?.name}</span>
        </div>
        <div className="field-wrapper">
          <span className="field-name">
            {getlocaliseText("email", "email")}:
          </span>
          <span className="field-value">{auth?.email}</span>
        </div>
        <AccountDetail />
        <FocusableButton
          isFocused={true}
          className="CodeSubmit"
          onClick={() => {
            window.location.reload();
          }}
        >
          {getlocaliseText("transactionHistory", "transactionHistory")}
        </FocusableButton>
        {
          <h2 className="title">
            {getlocaliseText("transactionHistory", "transactionHistory")}
          </h2>
        }
        <div style={{ marginTop: "20px",maxHeight:"250px",overflow:"hidden" }}>
          {pageData &&
            pageData?.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "24px",
                  borderBottom: "1px solid #333",
                  paddingBottom: "12px",

                  color: "#fff",
                  fontSize: "14px",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "16px" }}>
                  {item.content.title[getLanguage()]}
                </div>
                <div style={{ color: "#ccc", marginTop: "4px" }}>
                  Rented on {item.purchaseDate} for {item.amount}
                </div>
              </div>
            ))}
        </div>
      </div>
      {activeUserFreePass ? (
        <div className="free-pass">
          You currently have a free pass active on this account, valid
          until:&nbsp;
          <span>{toFormatedDate(activeUserFreePass?.toExpireAt)}</span>
        </div>
      ) : null}
    </>
  );
};

export default MyAccount;
