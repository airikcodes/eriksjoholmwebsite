import BannerVideo from "@/components/BannerVideo";
import type { ReactNode } from "react";

/* Inner-page banner, same format as the About carousel: an in-flow 3:2 picture (4:5 on phones) at the width of the text column,
   with the page title (Inter) and subtitle below it. Replaces the old full-width fixed banner + HeroTitle.
   Put it first inside the page's content box (PROSE_BOX / WIDE_BOX). `narrow` keeps it at the reading width inside a wide box. */
export default function PageBanner({
  image, position = "50% 50%", video, poster, title, aside, sub, narrow = false, alt = "", ratio, phoneRatio,
}: {
  /** picture box shape, e.g. "4 / 3". Default 3:2, and 4:5 on phones. Set these for group photos, where the default crop would cut people off (2026-12-09 QA). */
  ratio?: string; phoneRatio?: string;
  image: string; position?: string; video?: string; poster?: string;
  title: ReactNode; aside?: ReactNode; sub?: ReactNode; narrow?: boolean; alt?: string;
}) {
  return (
    <div className="page-banner-col" style={{ paddingTop: "clamp(5.5rem, 11vh, 7rem)", maxWidth: narrow ? "760px" : undefined, marginLeft: "auto", marginRight: "auto" }}>
      <style>{`.page-banner{position:relative;aspect-ratio:var(--pb-ratio,3 / 2);overflow:hidden;background:#161616;margin:0}
.page-banner img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.page-banner-head{position:relative;padding:1.6rem 0 clamp(1.5rem,4vw,2.5rem)}
.page-banner-aside{position:absolute;right:0;top:1.6rem;height:clamp(1.6rem,4.2vw,2.3rem);display:flex;align-items:center}.page-banner-head h1{font-family:var(--font-inter);font-weight:600;font-size:clamp(1.6rem,4.2vw,2.3rem);line-height:1.1;letter-spacing:.01em;margin:0;color:var(--color-ink-primary)}
.page-banner-head p{font-family:var(--font-inter);font-size:1rem;line-height:1.7;margin:.6rem 0 0;max-width:52ch;color:var(--color-ink-body)}
@media (max-width:700px){.page-banner{aspect-ratio:var(--pb-ratio-phone,4 / 5)}}`}</style>
      <div className="page-banner" style={{ ...(ratio ? { ["--pb-ratio" as string]: ratio } : {}), ...(phoneRatio ?? ratio ? { ["--pb-ratio-phone" as string]: phoneRatio ?? ratio } : {}) }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster ?? image} alt={alt} style={{ objectPosition: position }} />
        {video && <BannerVideo src={video} poster={poster ?? image} position={position} />}
      </div>
      <div className="page-banner-head">
        {aside ? <div className="page-banner-aside">{aside}</div> : null}
        <h1>{title}</h1>
        {sub ? <p>{sub}</p> : null}
      </div>
    </div>
  );
}
