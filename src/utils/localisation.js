import { getLanguage } from "./util";

export function getlocaliseText(id, defaultText) {
  let language = getLanguage();
  let genrictexts = window.genrictexts || {};
  let FoundGenricText = defaultText;
  
  if (genrictexts && genrictexts[language] && genrictexts[language][id]) {
    FoundGenricText = genrictexts[language][id];
  }
  if (FoundGenricText) return FoundGenricText;
  return defaultText;
}
