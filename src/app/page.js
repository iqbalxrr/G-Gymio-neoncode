import {
  FaqSection,
  GallerySection,
  HeroSection,
  InsightsSection,
  PricingSection,
  ProgramsSection,
  ScheduleSection,
  SiteFooter,
  SiteHeader,
  StorySection,
  TestimonialsSection,
  TrainersSection,
  TransformSection,
  WhyChooseSection,
} from "@/components/gymio-ui";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StorySection />
        <ProgramsSection />
        <WhyChooseSection />
        <GallerySection />
        <TransformSection />
        <TrainersSection />
        <PricingSection />
        <ScheduleSection />
        <TestimonialsSection />
        <FaqSection />
        <InsightsSection />
      </main>
      <SiteFooter />
    </>
  );
}
