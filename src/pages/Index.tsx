import { Loader } from "@/components/deepali/Loader";
import { Cursor } from "@/components/deepali/Cursor";
import { Nav } from "@/components/deepali/Nav";
import { Hero } from "@/components/deepali/Hero";
import { Marquee } from "@/components/deepali/Marquee";
import { About } from "@/components/deepali/About";
import { Categories } from "@/components/deepali/Categories";
import { FeaturedCollection } from "@/components/deepali/FeaturedCollection";
import { WhyUs } from "@/components/deepali/WhyUs";
import { Testimonials } from "@/components/deepali/Testimonials";
import { Showroom } from "@/components/deepali/Showroom";
import { CustomCTA } from "@/components/deepali/CustomCTA";
import { Contact } from "@/components/deepali/Contact";
import { Footer } from "@/components/deepali/Footer";

const Index = () => {
  return (
    <main className="bg-linen text-foreground">
      <Loader />
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Categories />
      <FeaturedCollection />
      <WhyUs />
      <Testimonials />
      <Showroom />
      <CustomCTA />
      <Contact />
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FurnitureStore",
          name: "Deepali Furniture Mall",
          image: "https://lovable.dev/opengraph-image-p98pqg.png",
          telephone: "+91-9130146677",
          email: "prasad_junnarkar@yahoo.com",
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Pune-Nashik Highway, Behind Fulsundar Market, Near Bus Stand, Bhorwadi",
            addressLocality: "Narayangaon",
            postalCode: "410504",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
          openingHours: "Mo-Su 10:00-20:30",
          foundingDate: "1981",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "3.8", reviewCount: "227" },
        }),
      }} />
    </main>
  );
};

export default Index;
