

import NotFoundCopy from "./NotFoundCopy";
import NotFoundIllustration from "./NotFoundIllustration";

const NotFoundContent = () => {

  return (
    
    <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <NotFoundCopy />
        <NotFoundIllustration />
      </div>
    </div>
  );
};

export default NotFoundContent;
