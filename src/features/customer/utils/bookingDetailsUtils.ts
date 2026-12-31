



export const formatBookingDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const formatBookingPrice = (price: number) =>
  `BDT ${price.toLocaleString("en-BD")}`;
