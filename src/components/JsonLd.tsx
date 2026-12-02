// Structured data (schema.org) for Google: who we are, what we offer, where.
export const SITE_URL = "https://www.kukinmedia.cz";
export const ORG_ID = `${SITE_URL}/#organization`;
export const STUDIO_ID = `${SITE_URL}/#studio`;

export const AREA_SERVED = [
  { "@type": "City", name: "Brno" },
  { "@type": "Country", name: "Česko" },
  { "@type": "Continent", name: "Evropa" },
];

// KUKIN Studio, the place on Cejl: podcasts and studio rental happen here.
export const STUDIO_BUSINESS = {
  "@type": "LocalBusiness",
  "@id": STUDIO_ID,
  name: "KUKIN Studio",
  description: "Foto, video a podcast studio v Brně na Cejlu.",
  url: `${SITE_URL}/podcast`,
  image: `${SITE_URL}/studio/images/gallery/zakulisi-studio.jpg`,
  telephone: "+420739803734",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cejl 29/76",
    addressLocality: "Brno",
    postalCode: "602 00",
    addressCountry: "CZ",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "20:00",
  },
  parentOrganization: { "@id": ORG_ID },
  sameAs: ["https://www.instagram.com/kukinstudio/"],
};

export function JsonLd({ data }: { data: object }) {
  return <script dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} type="application/ld+json" />;
}

export function breadcrumbs(items: Array<[string, string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
