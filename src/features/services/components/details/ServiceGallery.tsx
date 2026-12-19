
// "use client";

// import Image from "next/image";
// import { useState } from "react";

// interface ServiceGalleryProps {
//   images?: string[];
//   serviceName: string;
// }

// const ServiceGallery = ({   
//   images,
//   serviceName,
// }: ServiceGalleryProps) => {

//   // Track which image is currently selected
//   const [selectedImage, setSelectedImage] = useState(0);

//   // Handle services without images
//   if (!images || images.length === 0) {
//     return (
//       <div className="flex h-80 items-center justify-center rounded-2xl bg-secondary">
//         <p className="text-muted-foreground">
//           No images available for this service.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">

//       {/* Main selected image */}
//       <div className="relative h-72 overflow-hidden rounded-2xl sm:h-105">
//         <Image
//           src={images[selectedImage]}
//           alt={`${serviceName} - image ${selectedImage + 1}`}
//           fill
//           priority
//           sizes="(max-width: 640px) 100vw, 80vw"
//           className="object-cover"
//         />
//       </div>

//       {/* Image thumbnails */}
//       {images.length > 1 && (
//         <div className="flex gap-3 overflow-x-auto pb-2">

//           {images.map((image, index) => (
//             <button
//               key={`${image}-${index}`}
//               type="button"
//               onClick={() => setSelectedImage(index)}
//               aria-label={`View image ${index + 1}`}
//               aria-pressed={selectedImage === index}
//               className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-32 ${
//                 selectedImage === index
//                   ? "border-antique-gold"
//                   : "border-transparent opacity-70 hover:opacity-100"
//               }`}
//             >
//               <Image
//                 src={image}
//                 alt={`${serviceName} thumbnail ${index + 1}`}
//                 fill
//                 sizes="128px"
//                 className="object-cover"
//               />
//             </button>
//           ))}

//         </div>
//       )}

//     </div>
//   );
// };

// export default ServiceGallery;



"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ServiceGalleryProps {
  images?: string[];
  serviceName: string;
}

const ServiceGallery = ({
    images,
    serviceName,
  }: ServiceGalleryProps) => {

  const [selectedImage, setSelectedImage] = useState(0);
  const reduceMotion = useReducedMotion();

  const hasImages = Boolean(images?.length);
  const currentImage = images?.[selectedImage];

  if (!hasImages || !currentImage) {
    return (

      <div className="flex min-h-70 flex-col items-center justify-center gap-3 bg-beige text-mocha dark:bg-[#30241C] dark:text-soft-mocha sm:min-h-105">
        
        <ImageIcon size={38} strokeWidth={1} />
        <p className="text-sm">No images available for this service.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_110px]">

      {/* Main image */}
      <div className="group relative h-70 overflow-hidden bg-beige sm:h-107.5 lg:h-127.5">

        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <Image
              src={currentImage}
              alt={`${serviceName} - image ${selectedImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 85vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Image counter */}
        <div className="absolute bottom-4 right-4 bg-dark-espresso/70 px-4 py-2 text-xs font-medium tracking-wider text-white backdrop-blur-md">
          {String(selectedImage + 1).padStart(2, "0")} /{" "}
          {String(images!.length).padStart(2, "0")}
        </div>

        {/* Image caption */}
        <div className="absolute bottom-4 left-4 max-w-[70%] text-sm font-medium text-white drop-shadow-lg">
          {serviceName}
        </div>
      </div>

      {/* Thumbnail list */}
      {images!.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 lg:max-h-127.5 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0">

          {images!.map((image, index) => {
            const isSelected = selectedImage === index;

            return (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View image ${index + 1}`}
                aria-pressed={isSelected}
                className={`relative h-19 w-23 shrink-0 overflow-hidden border-2 transition-all duration-300 sm:h-22.5 sm:w-30 lg:h-23.75 lg:w-full ${
                  isSelected
                    ? "border-antique-gold opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={image}
                  alt={`${serviceName} thumbnail ${index + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />

                {isSelected && (
                  <div className="absolute inset-0 bg-antique-gold/10" />
                )}
              </button>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default ServiceGallery;

