import HeroSection from "@/components/homepage/components/heroBanner/HeroSection";
import { createPageMetadata } from "@/lib/pageMetadata";

export const metadata = createPageMetadata({
  title: "WedPlan | Wedding Planning Platform",
  description:
    "Discover wedding services, connect with vendors, and plan your perfect wedding with WedPlan.",
  path: "/",
  absoluteTitle: true,
});

const HomePage = () => {
  return (
    <div>
      <HeroSection />
    </div>
  );
};

export default HomePage;
