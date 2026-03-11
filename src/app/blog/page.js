import { BlogGridSection, PageHero, SiteFooter, SiteHeader } from "@/components/gymio-ui";

export const metadata = {
  title: "Blogs",
};

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero title="Blogs" breadcrumb="Blogs" />
        <BlogGridSection />
      </main>
      <SiteFooter />
    </>
  );
}
