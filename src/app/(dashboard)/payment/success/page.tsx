import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Payment Successful",
  description: "Your WedPlan payment was completed successfully.",
  path: "/payment/success",
  noIndex: true,
});

const PaymentSuccessPage = () => {
  return <div />;
};

export default PaymentSuccessPage;
