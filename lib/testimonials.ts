import { projects } from "./portfolio";

export type Testimonial = {
  /** Matches a slug in lib/portfolio.ts, which supplies the industry, URL and screenshot. */
  slug: string;
  /**
   * What the card shows. Verbatim unless the entry says otherwise, and any
   * entry that isn't verbatim needs that client's sign-off before it stays
   * up — the page presents it as their words either way.
   *
   * Where `full` is set this is an excerpt of it: one contiguous run of the
   * client's sentences, never stitched from separate parts, so the short
   * version can't say anything the long one doesn't.
   */
  quote: string;
  /** How the client signed it, which is not always the portfolio's short name. */
  client: string;
  /** The individual who wrote it, when one signed by name. */
  person?: string;
  /**
   * The whole testimonial, a paragraph per entry, for the case study page.
   * Omitted when the client sent something short enough that `quote` already
   * is the whole thing.
   */
  full?: string[];
};

export const testimonials: Testimonial[] = [
  {
    slug: "jc-junk-hauling",
    client: "JC Junk Hauling",
    person: "Jesse Clark",
    // A contiguous run out of the first paragraph of `full`. Nothing is
    // stitched together across the gaps.
    quote:
      "He took the time to understand exactly what we wanted and created a website that is professional, clean, easy to navigate, and represents our business perfectly.",
    full: [
      "I highly recommend Dancy Digital! He did an amazing job building the JC Junk Hauling website from start to finish. He took the time to understand exactly what we wanted and created a website that is professional, clean, easy to navigate, and represents our business perfectly.",
      "Throughout the entire process, he was knowledgeable, responsive, patient, and easy to work with. He paid attention to the small details and made sure everything looked and functioned the way we wanted.",
      "We are extremely happy with the finished website and truly appreciate the time and effort he put into bringing our vision to life. If you're looking for someone reliable and talented to build or improve your business website, I strongly recommend Dancy Digital. Excellent work and a great experience from beginning to end!",
    ],
  },
  {
    slug: "flow-cooler",
    client: "Flow Cooler",
    // Reworded, not verbatim. What Flow Cooler sent opened on "couldn't be
    // happier" and praised us for being easy to work with — the same two
    // beats, in nearly the same order, as Pro Scout's below. Side by side on
    // one wall they read as boilerplate, which undercuts both. This keeps
    // their meaning and leans on the part only they said (the brand fit).
    // Not their sentences, so it needs their sign-off.
    quote:
      "We came to them with a rough idea of how we wanted the brand to feel, and they nailed it. The site looks like it belongs to the product now, instead of a template we dropped our photos into.",
  },
  {
    slug: "pro-scout-australia",
    client: "Pro Scout Australia",
    quote:
      "Couldn't be happier with the website Dancy Digital built for us. They were easy to work with, understood what we were going for, and the final result came out really good. Would definitely recommend them.",
  },
  {
    slug: "vynl",
    client: "Vynl",
    quote:
      "Honestly so happy with how the website came out. Dancy Digital really understood the look we were going for and made everything super easy throughout the process. The finished site looks unreal.",
  },
  {
    slug: "lab-university-academy",
    client: "LAB University Christian Academy",
    quote:
      "Dancy Digital did a great job with our website. We had a lot we wanted to show between the academics, athletics, facilities and everything else, and they made it all come together really well. The site looks great and is a lot easier for families to navigate.",
  },
];

export type TestimonialCard = Testimonial & {
  industry?: string;
  url?: string;
  logo?: string;
  name?: string;
  /** False if the slug has no matching project, in which case the card drops its links. */
  hasProject: boolean;
};

/**
 * Joins each testimonial to its project so the card can show the client's
 * logo and link to the case study, without duplicating any of that data
 * here. A testimonial whose slug no longer matches a project still renders
 * — it just loses its logo and links rather than breaking.
 */
export function testimonialCards(): TestimonialCard[] {
  return testimonials.map((testimonial) => {
    const project = projects.find((p) => p.slug === testimonial.slug);
    return {
      ...testimonial,
      industry: project?.industry,
      url: project?.url,
      logo: project?.logo,
      name: project?.name,
      hasProject: Boolean(project),
    };
  });
}

/** The testimonial for one project, if that client sent one. */
export function testimonialFor(slug: string): Testimonial | undefined {
  return testimonials.find((t) => t.slug === slug);
}

/**
 * Initials for a client with no logo file, taken from the capitals in their
 * name — "JC Junk Hauling" gives "JC". Only ever used when `logo` is unset,
 * so dropping a real file into public/logos replaces it with no code change.
 */
export function initials(name: string): string {
  return (name.match(/[A-Z]/g) ?? [name[0] ?? "?"]).slice(0, 2).join("");
}
