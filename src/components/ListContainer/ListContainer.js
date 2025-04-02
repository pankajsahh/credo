import React, { Fragment, memo, useCallback, useEffect } from "react";
import "./index.scss";
import List from "../List/index";
import {
  FocusContext,
  useFocusable,
} from "@noriginmedia/norigin-spatial-navigation";
import { oldESscrollTo } from "../../utils/util";
import { getlocaliseText } from "../../utils/localisation";
const ListContainer = (props) => {
  const { ref, focusKey, focusSelf } = useFocusable({
    trackChildren: true,
    saveLastFocusedChild: true,
  });
  const { listData, isFocused } = props;
  useEffect(() => {
    if (isFocused) {
      focusSelf();
    }
  }, []);

  const onRowFocus = useCallback(
    ({ y, height }, trayIndex) => {
       oldESscrollTo(ref.current,0,y)
    },
    [ref]
  );

  const allValues = listData ? Object.values(listData) : [];
  console.log(allValues,"allValues")

  return (
    <FocusContext.Provider value={focusKey}>
      <div ref={ref} className="list-container">
                <List
                  trayName={getlocaliseText('recentlyViewedTrayText',"More Movies")}
                  trayClassName={""}
                  listData={allValues}
                  focusHandler={onRowFocus}
                  isFocused={true }
                  trayindex={0}
                  trayItemType = {"moreMovies"}
                  setCurrentSelectedItem={props?.setCurrentSelectedItem}
                />

      </div>
    </FocusContext.Provider>
  );
};

export default memo(ListContainer);
