
// Available booking statuses
export type BookingStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "cancelled";

// Information required to create a booking
export interface CreateBookingData {
  serviceId: string;
  eventDate: string;
  eventLocation: string;
  customerMessage: string;
}

// Service information attached to a booking
export interface IBookingService {
  _id: string;
  serviceName: string;
  image?: string;
  images?: string[];
  category?: string;
  price?: number;
  location?: string;
  description?: string;
}

// Vendor or customer information
export interface IBookingUser {
  _id: string;
  name: string;
  email?: string;
  image?: string;
}

// Complete booking information
export interface IBooking {
  _id: string;
  serviceId: string;
  vendorId: string;
  customerId: string;

  eventDate: string;
  eventLocation: string;

  // Backend stores the customer message as "message"
  message?: string;

  // Supports older booking records
  customerMessage?: string;

  status: BookingStatus;
  createdAt: string;

  // Additional information returned by the backend
  service?: IBookingService | null;
  vendor?: IBookingUser | null;
  customer?: IBookingUser | null;
}
