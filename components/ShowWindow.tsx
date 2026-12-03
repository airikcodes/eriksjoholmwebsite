import Link from "next/link";
import Image from "next/image";

// "Shop window" beside the song concierge: the three shows Erik focuses on,
// using the covers from the Svenska kulturfonden application (Myths Unplugged,
// Fox Fire) plus a GLENN cover in the same style.
const shows = [
  { id: "myths", title: "Myths Unplugged", href: "#ts-myths", src: "/images/shows/show-myths.jpg", alt: "Cover: Myths Unplugged, Nordic mythology told and sung" },
  { id: "fox", title: "Fox Fire", href: "#ts-fox", src: "/images/shows/show-fox.jpg", alt: "Cover: Fox Fire, Finnish tales told and sung" },
  { id: "glenn", title: "GLENN", href: "/storyteller", src: "/images/shows/show-glenn.jpg", alt: "Cover: GLENN, a storytelling concert" },
];

export default function ShowWindow() {
  return (
    <aside className="conc-window" aria-label="Storytelling shows">
      <div className="conc-fan">
        {shows.map((s) => (
          <Link key={s.id} href={s.href} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title}>
            <Image src={s.src} alt={s.alt} width={800} height={1192} sizes="(min-width: 960px) 300px, (min-width: 641px) 30vw, 62vw" />
          </Link>
        ))}
      </div>
    </aside>
  );
}
