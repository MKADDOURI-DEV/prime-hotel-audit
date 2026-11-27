import fr from "./fr";
import en from "./en";
import ar from "./ar";

const dictionaries = { fr, en, ar };

/** Returns the content dictionary for a language, falling back to French. */
export function getContent(lang) {
  return dictionaries[lang] || fr;
}

export default dictionaries;