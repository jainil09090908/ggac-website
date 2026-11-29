// G-GAC company information — single source of truth for contacts/offices.
export const SITE = {
  name: "Great Global Academic Consultant",
  shortName: "G-GAC",
  tagline: "Your Gateway to Global Education",
  slogan: "Study abroad with us.",
  description:
    "Great Global Academic Consultant (G-GAC) helps students in South Sudan and Uganda gain admission, scholarships and study opportunities abroad — from choosing a course to visa support and pre-departure preparation.",
  email: "globalacademicssd@gmail.com",
  phones: ["+211925742470", "+256789988854"],
  phoneDisplay: ["+211 925 742 470", "+256 789 988 854"],
  offices: [
    {
      city: "Juba, South Sudan",
      address: "City Mall Malakia, 3rd Floor, Office 332, Juba, South Sudan",
      phone: "+211 925 742 470",
    },
    {
      city: "Kampala, Uganda",
      address: "Kabalagala, Joyna House, Shop No. 001, Ground Floor, Kampala, Uganda",
      phone: "+256 789 988 854",
    },
  ],
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
  },
} as const;

export function whatsappLink(message: string, phone = SITE.phones[0]) {
  const digits = phone.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Study Destinations", href: "/destinations" },
  { label: "Universities", href: "/universities" },
  { label: "Courses & Programs", href: "/courses" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Our Services", href: "/services" },
  { label: "Success Stories", href: "/success-stories" },
] as const;
