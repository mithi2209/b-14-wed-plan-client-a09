
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from "react";


const useServiceImage = () => {

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [previewUrl, setPreviewUrl] = useState("");

  const imageInputRef = useRef<HTMLInputElement>(null);


  // Generate and clean up the preview URL
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);

    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [imageFile]);


  // Handle image selection
  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageFile(file);
  };

  
  // Remove selected image
  const removeImage = () => {
    setImageFile(null);

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  return {
    imageFile,
    previewUrl,
    imageInputRef,
    handleImageChange,
    removeImage,
  };
};

export default useServiceImage;
