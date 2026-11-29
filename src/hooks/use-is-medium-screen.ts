import * as React from "react";

const MEDIUM_MIN_WIDTH = 768;
const MEDIUM_MAX_WIDTH = 1023;

/**
 * Matches Tailwind's `md` range without `lg`: 768px through 1023px.
 * Starts false so server and client markup agree before hydration.
 */
export function useIsMediumScreen() {
  const [isMediumScreen, setIsMediumScreen] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia(
      `(min-width: ${MEDIUM_MIN_WIDTH}px) and (max-width: ${MEDIUM_MAX_WIDTH}px)`,
    );

    const updateMatch = () => setIsMediumScreen(mediaQuery.matches);

    mediaQuery.addEventListener("change", updateMatch);
    updateMatch();

    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  return isMediumScreen;
}
