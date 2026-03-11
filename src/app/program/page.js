import {
  FaqSection,
  GallerySection,
  InsightsSection,
  PageHero,
  ProgramsSection,
  SiteFooter,
  SiteHeader,
  TrainersSection,
  TransformSection,
} from "@/components/gymio-ui";

export const metadata = {
  title: "Program",
};

export default function ProgramPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title="Program" breadcrumb="Program" />
        <ProgramsSection />
        <GallerySection />
        <TransformSection />
        <TrainersSection />
        <InsightsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
