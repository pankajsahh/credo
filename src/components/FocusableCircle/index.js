import React, { useEffect, useState } from "react";
import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import "./index.scss";

export const FocusableCircle = ({
  focusable = true,
  onClick,
  isFocused,
  focusKey,
  selectedCircle = false,
}) => {
  const { ref, focusSelf, focused } = useFocusable({
    focusable: focusable,
    focusKey: focusKey,
    onBlur: () => {
      ref?.current?.blur();
    },
    onEnterPress: () => {
      onClick();
    },
  });

  useEffect(() => {
    if (isFocused) {
      setTimeout(() => {
        focusSelf();
      }, 2);
    }
  }, [focusSelf]);

  return (
    <div
      className={ ` ${selectedCircle &&" circle-selected "} ${focused ? " circle-focused" : " circle-secondary"}` }
      onClick={onClick}
      ref={ref}
    ></div>
  );
};
