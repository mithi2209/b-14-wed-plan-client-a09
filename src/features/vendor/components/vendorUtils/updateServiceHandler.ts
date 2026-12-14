
import { updateService } from "@/lib/actions/vendor-actions";
import { uploadProfileImage } from "@/lib/uploadImage/uploadImage";

import type {
  IVendorService,
  CreateServiceData,
} from "@/types/service";

interface UpdateServiceParams {
  service: IVendorService;
  formData: FormData;
  imageFile: File | null;
}

export const updateServiceHandler = async ({
    service,
    formData,
    imageFile,
    }: UpdateServiceParams) => {


  const serviceData: CreateServiceData = {

    serviceName: String(formData.get("serviceName") || "").trim(),
    category: String(formData.get("category") || ""),
    price: Number(formData.get("price")),
    location: String(formData.get("location") || "").trim(),
    description: String(formData.get("description") || "").trim(),
    images: service.images,
    
  };


  // Upload a new image only when the vendor selects one.
  if (imageFile) {
    const imageUrl = await uploadProfileImage(imageFile);
    serviceData.images = [imageUrl];
  }

  if (!serviceData.images.length) {
    throw new Error("Please upload a service image.");
  }

  return updateService(service._id, serviceData);
};
