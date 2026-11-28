import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "Payment Cancelled",
  description:
    "Your WedPlan payment was cancelled. You can try again whenever you’re ready.",
  path: "/payment/cancel",
  noIndex: true,
});

const PaymentCancelPage = () => {
  return <div />;
};

export default PaymentCancelPage;
