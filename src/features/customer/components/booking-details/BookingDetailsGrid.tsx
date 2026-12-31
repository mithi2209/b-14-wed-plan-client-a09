
import BookingEventInfo from "./BookingEventInfo";
import BookingVendorInfo from "./BookingVendorInfo";
import type { IBooking } from "@/types/bookingTypes";
import BookingDetailsAnimation from "./animations/BookingDetailsAnimation";

interface BookingDetailsGridProps {
  booking: IBooking;
}

const BookingDetailsGrid = ({ booking }: BookingDetailsGridProps) => {
  return (
    <BookingDetailsAnimation delay={0.2}>
      <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-2">
        <BookingEventInfo booking={booking} />
        <BookingVendorInfo booking={booking} />
      </div>
    </BookingDetailsAnimation>
  );
};

export default BookingDetailsGrid;