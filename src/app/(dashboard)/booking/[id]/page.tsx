                   
      
      

import { createPageMetadata } from "@/lib/pageMetadata";

import BookingFormHeader from "@/features/bookings/components/bookingForm/BookingFormHeader";
import BookingForm from "@/features/bookings/components/bookingForm/BookingForm";
import BookingFormFooter from "@/features/bookings/components/bookingForm/BookingFormFooter";

export const metadata = createPageMetadata({
  title: "Book Service",
  description:
    "Confirm your wedding service booking details and complete your reservation on WedPlan.",
  noIndex: true,
});


interface BookingServicePageProps {
  params: Promise<{
    id: string;
  }>;
}


const BookingServicePage = async ({
  params,
}: BookingServicePageProps) => {

    // Get the service ID from the URL
  const { id } = await params;


  return( 

    <main className="flex min-h-screen flex-col bg-ivory dark:bg-dark-espresso">
        <BookingFormHeader serviceId={id} />

      <div className="flex-1">
        <BookingForm serviceId={id} />
      </div>

      <BookingFormFooter />
    </main>
    
  );
};

export default BookingServicePage;