

import type { ComponentProps } from "react";


import type { IVendorService } from "@/types/service";
import ServiceImageUpload from "../forms/ServiceImageUpload";
import ServiceDetailsFields from "../forms/ServiceDetailsFields";


type ImageUploadProps = ComponentProps<typeof ServiceImageUpload>;


interface EditServiceContentProps {
  service: IVendorService;
  imageUploadProps: Omit<ImageUploadProps, "existingImageUrl">;
}

const EditServiceContent = ({

    service,
    imageUploadProps,
    }: EditServiceContentProps) => {

  return (

    <div className="grid grid-cols-1 gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-10 lg:p-8">
      <div className="min-w-0">

        <ServiceDetailsFields initialValues={service} />
      </div>

      <div className="min-w-0">
        
        <ServiceImageUpload
          {...imageUploadProps}
          existingImageUrl={service.images[0]}
        />
      </div>
    </div>
  );
};

export default EditServiceContent;
