import {
  FaqSection,
  PageHero,
  PricingSection,
  ProgramsSection,
  SiteFooter,
  SiteHeader,
} from "@/components/gymio-ui";

export const metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title="Pricing" breadcrumb="Pricing" />
        <PricingSection includeToggle />
        <ProgramsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
