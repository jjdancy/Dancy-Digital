import Image from "next/image";
import { initials } from "@/lib/testimonials";

/**
 * A client's logo on a white plate, falling back to their initials when there
 * is no logo file for them.
 *
 * The logo is contained rather than cropped: across the five clients these are
 * a wide wordmark, a tall crest and a badge with its own baked-in background,
 * so a square avatar crop would cut half of them apart. The plate keeps every
 * mark the same size and shape whatever its proportions.
 *
 * The client's name always sits next to this in the markup, so the mark is
 * decorative to a screen reader and carries an empty alt rather than
 * repeating the name.
 */
export default function ClientMark({
  name,
  logo,
}: {
  name: string;
  logo?: string;
}) {
  if (!logo) {
    return (
      <span
        aria-hidden
        className="flex h-11 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-white font-display text-lg tracking-tight text-accent"
      >
        {initials(name)}
      </span>
    );
  }

  return (
    <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-white p-1.5">
      <Image src={logo} alt="" fill sizes="64px" className="object-contain" />
    </span>
  );
}
