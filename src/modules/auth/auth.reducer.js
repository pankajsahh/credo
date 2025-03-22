let authInfo = localStorage.getItem("credo_auth_data");
// let isLogin = localStorage.getItem("isLogin") || false;
// console.log("authInfo=== ", authInfo);
// isLogin = isLogin === "true" || isLogin === true;
authInfo = authInfo ? JSON.parse(authInfo) : {};
const initialState = {
  createdAt: authInfo.createdAt || " ",
  email: authInfo.email||"",
  expiresIn: authInfo.expiresIn||"",
  isLogin: authInfo.isLogin||"",
  role: authInfo.role||"",
  token:authInfo.token||"",
  updatedAt:authInfo.updatedAt||"",
  _id: authInfo._id||"",
};
const derivedState = {
  _id: "",
  email: "",
  role: null,
};

// eslint-disable-next-line import/no-anonymous-default-export
export default (state = initialState, action) => {
  const type = action && action.type;
  switch (type) {
    case "SET_TOKEN":
      return { ...state, ...action.data };
    case "SET_AUTH_INFO":
      if (action.data) {
        return { ...state, ...action.data };
      } else {
        return { ...state, ...derivedState };
      }
    case "SET_LOGIN_STATUS":
      return { ...state, ...action.data };
    default:
      return state;
  }
};
