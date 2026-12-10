




"use client";

import Image from "next/image";
import { ImagePlus, Upload, X } from "lucide-react";
import type { ChangeEvent, RefObject } from "react";

interface ServiceImageUploadProps {
  previewUrl: string;
  imageInputRef: RefObject<HTMLInputElement | null>;
  handleImageChange: (event: ChangeEvent<HTMLInputElement>) => void;
  removeImage: () => void;
}

const inputClass =
  "h-[50px] w-full rounded-xl border border-[#E5D7C6] bg-white/80 px-4 text-sm text-espresso outline-none transition-all duration-300 placeholder:text-[#A99A8B] hover:border-[#C7AD91] focus:border-antique-gold focus:ring-4 focus:ring-antique-gold/10 dark:border-[#514033] dark:bg-[#211912]/60 dark:text-[#F5EADF] dark:placeholder:text-soft-mocha dark:hover:border-[#8D7056] dark:focus:border-antique-gold";

const ServiceImageUpload = ({

    previewUrl,
    imageInputRef,
    handleImageChange,
    removeImage,
    }: ServiceImageUploadProps) => {


  return (
    
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-semibold text-espresso dark:text-[#F5EADF]">
          Service Image <span className="text-red-500">*</span>
        </h3>

        <p className="mt-1 text-xs leading-6 text-[#8D7967] dark:text-[#BCA58E]">
          Upload a beautiful image that represents your wedding service.
        </p>
      </div>

      {/* Image Preview / Upload */}
      <div className="relative">
        {previewUrl ? (
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image
              src={previewUrl}
              alt="Selected service preview"
              fill
              unoptimized
              className="object-cover"
            />

            <button
              type="button"
              onClick={removeImage}
              aria-label="Remove selected image"
              className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-red-600"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <label
            htmlFor="imageFile"
            className="group flex aspect-4/3 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D9C4AA] bg-white/60 px-5 text-center transition-all duration-300 hover:border-antique-gold hover:bg-antique-gold/5 dark:border-[#66513D] dark:bg-dark-espresso/30 dark:hover:border-antique-gold dark:hover:bg-antique-gold/5"
          >
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-antique-gold/15 text-antique-gold transition-transform duration-300 group-hover:-translate-y-1">
              <ImagePlus size={27} strokeWidth={1.6} />
            </div>

            <p className="text-sm font-semibold text-espresso dark:text-[#F5EADF]">
              Choose a service image
            </p>

            <p className="mt-2 text-xs leading-5 text-[#8D7967] dark:text-[#BCA58E]">
              Browse your device and select an image.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-mocha dark:bg-antique-gold dark:text-espresso">
              <Upload size={14} />
              Upload Image
            </span>

            <p className="mt-4 text-[10px] text-soft-mocha">
              JPG, PNG or WEBP
            </p>
          </label>
        )}

        <input
          ref={imageInputRef}
          id="imageFile"
          name="imageFile"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleImageChange}
          required
          className="hidden"
        />
      </div>

      {/* Upload Information */}
      <div className="rounded-xl border border-antique-gold/20 bg-antique-gold/5 p-3.5">
        <div className="flex items-start gap-2.5">
          <Upload
            size={16}
            className="mt-0.5 shrink-0 text-antique-gold"
          />

          <p className="text-xs leading-5 text-[#806B5A] dark:text-[#C2AD99]">
            Your image will be uploaded to ImgBB before your service is saved.
          </p>
        </div>
      </div>

      {/* Optional Image URL */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="imageUrl"
            className="text-sm font-semibold text-espresso dark:text-[#F5EADF]"
          >
            Image URL
          </label>

          <span className="rounded-full bg-beige/70 px-2.5 py-1 text-[10px] font-semibold text-mocha dark:bg-[#49372B] dark:text-[#D7B994]">
            Optional
          </span>
        </div>

        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          placeholder="https://example.com/image.jpg"
          className={inputClass}
        />

        <p className="mt-2 text-[11px] leading-5 text-[#9A8674] dark:text-[#BCA58E]">
          Optional external image URL. Uploading an image file is still required.
        </p>
      </div>
    </div>
  );
};

export default ServiceImageUpload;
