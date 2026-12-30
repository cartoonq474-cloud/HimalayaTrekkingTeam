import { HeroSection } from "@/components/home/HeroSection";
import { AdventureTabsSection } from "@/components/home/AdventureTabsSection";
import { TrustPartnerSection } from "@/components/home/TrustPartnerSection";
import { ReviewsCarouselSection } from "@/components/home/ReviewsCarouselSection";
import {
  ActivitiesSection,
  BestOfBhutanTibetSection,
  BlogSection,
  CommunitySection,
  DestinationsSection,
  EbcComparisonSection,
  FaqSection,
  SpeakExpertSection,
  VideoReviewsSection,
  WhyAceSection,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AdventureTabsSection />
      <TrustPartnerSection />
      <ReviewsCarouselSection />
      <WhyAceSection />
      <VideoReviewsSection />
      <DestinationsSection />
      <ActivitiesSection />
      <EbcComparisonSection />
      <BestOfBhutanTibetSection />
      <FaqSection />
      <SpeakExpertSection />
      <CommunitySection />
      <BlogSection />
    </>
  );
}
