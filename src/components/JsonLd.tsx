import { site } from "@/lib/content";
import { shopData } from "@/lib/shopData";

/** LocalBusiness + ComputerStore + FAQPage structured data for GS IT SOLUTIONS. */
export function JsonLd() {
  const { shop, faq } = shopData;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ComputerStore"],
        "@id": `${site.url}/#store`,
        name: shop.name,
        legalName: shop.legalName,
        url: site.url,
        logo: `${site.url}/logo.png`,
        image: `${site.url}/assets/shop-front.svg`,
        description: shop.description,
        telephone: shop.phoneRaw,
        email: shop.email,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: shop.address,
          addressLocality: shop.city,
          addressRegion: shop.state,
          postalCode: shop.pincode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "23.0768",
          longitude: "72.5186",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "20:00",
          },
        ],
        sameAs: [
          shop.social.facebook,
          shop.social.instagram,
          shop.social.googleMaps,
          shop.social.whatsapp,
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
