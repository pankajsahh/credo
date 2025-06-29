import { createStore, applyMiddleware } from "redux";
import logger from "redux-logger";
import createRootReducer from "./root-reducer";

const isClient = typeof window !== "undefined";

export default (history, initialState = {}) => {
  const middlewares = [];

  if (isClient && process.env.NODE_ENV !== "production") {
    middlewares.push(logger);
  }

  const store = createStore(
    createRootReducer(history),
    initialState,
    applyMiddleware(...middlewares)
  );
  return store;
};
