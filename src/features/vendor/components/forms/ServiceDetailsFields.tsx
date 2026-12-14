


import { MapPin } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/config/serviceFilterOptions";
import type { CreateServiceData } from "@/types/service";

interface ServiceDetailsFieldsProps {
  initialValues?: Partial<CreateServiceData>;
}

const inputClass =
  "h-[50px] w-full rounded-xl border border-[#E5D7C6] bg-white/80 px-4 text-sm text-espresso outline-none transition-all duration-300 placeholder:text-[#A99A8B] hover:border-[#C7AD91] focus:border-antique-gold focus:ring-4 focus:ring-antique-gold/10 dark:border-[#514033] dark:bg-[#211912]/60 dark:text-[#F5EADF] dark:placeholder:text-soft-mocha dark:hover:border-[#8D7056] dark:focus:border-antique-gold";

const labelClass =
  "mb-2 block text-sm font-semibold text-espresso dark:text-[#F5EADF]";

const ServiceDetailsFields = ({
  initialValues,
}: ServiceDetailsFieldsProps) => {
  return (
    <div className="space-y-5">

      {/* Service Name */}
      <div>
        <label htmlFor="serviceName" className={labelClass}>
          Service Name <span className="text-red-500">*</span>
        </label>

        <input
          id="serviceName"
          name="serviceName"
          type="text"
          required
          defaultValue={initialValues?.serviceName ?? ""}
          placeholder="e.g. Luxury Wedding Photography"
          className={inputClass}
        />
      </div>

      {/* Category and Price */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div>
          <label htmlFor="category" className={labelClass}>
            Service Category <span className="text-red-500">*</span>
          </label>

          <select
            id="category"
            name="category"
            required
            defaultValue={initialValues?.category ?? ""}
            className={`${inputClass} appearance-none`}
          >
            <option value="" disabled>
              Select a category
            </option>

            {SERVICE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="price" className={labelClass}>
            Price (BDT) <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-soft-mocha">
              BDT
            </span>

            <input
              id="price"
              name="price"
              type="number"
              min="1"
              step="1"
              required
              defaultValue={initialValues?.price ?? ""}
              placeholder="25000"
              className={`${inputClass} pl-14`}
            />
          </div>
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className={labelClass}>
          Location <span className="text-red-500">*</span>
        </label>

        <div className="relative">
          <MapPin
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-mocha"
          />

          <input
            id="location"
            name="location"
            type="text"
            required
            defaultValue={initialValues?.location ?? ""}
            placeholder="e.g. Dhaka, Bangladesh"
            className={`${inputClass} pl-11`}
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor="description" className={labelClass}>
            Service Description <span className="text-red-500">*</span>
          </label>

          <span className="text-[11px] text-soft-mocha">
            Tell couples about your service
          </span>
        </div>

        <textarea
          id="description"
          name="description"
          required
          rows={6}
          defaultValue={initialValues?.description ?? ""}
          placeholder="Describe your service, what makes it special, and what couples can expect..."
          className="w-full resize-y rounded-xl border border-[#E5D7C6] bg-white/80 px-4 py-3 text-sm leading-7 text-espresso outline-none transition-all duration-300 placeholder:text-[#A99A8B] hover:border-[#C7AD91] focus:border-antique-gold focus:ring-4 focus:ring-antique-gold/10 dark:border-[#514033] dark:bg-dark-espresso/60 dark:text-[#F5EADF] dark:placeholder:text-soft-mocha dark:hover:border-[#8D7056] dark:focus:border-antique-gold"
        />
      </div>

    </div>
  );
};

export default ServiceDetailsFields;

