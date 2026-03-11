import {
  ContactCardsSection,
  ContactFormSection,
  FaqSection,
  MapSection,
  PageHero,
  SiteFooter,
  SiteHeader,
} from "@/components/gymio-ui";

export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title="Contact Us" breadcrumb="Contact Us" />
        <ContactCardsSection />
        <ContactFormSection />
        <MapSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
