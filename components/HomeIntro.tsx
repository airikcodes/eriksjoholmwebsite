import Link from "next/link";
import { HOME_INTRO_PLACEMENT } from "@/lib/home-intro";

export default function HomeIntro({ text, readMore, href }: { text: string; readMore: string; href: string }) {
  return (
    <section className={`home-intro home-intro--${HOME_INTRO_PLACEMENT}`} aria-label="About">
      <p className="home-intro-text">{text}</p>
      <Link href={href} className="home-intro-more">{readMore}</Link>
    </section>
  );
}
