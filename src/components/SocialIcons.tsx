import { site } from "@/lib/site";
import { Facebook, Instagram, TikTok, WhatsApp, Youtube } from "./icons";

// Brand-coloured social badges (shared). Used under the hero on mobile, where
// the header social row is hidden to avoid overlapping the logo.
const INSTAGRAM_GRADIENT =
  "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)";

const socials = [
  { Icon: Youtube, href: site.socials.youtube, label: "YouTube", bg: "#ff0000" },
  { Icon: Facebook, href: site.socials.facebook, label: "Facebook", bg: "#1877f2" },
  { Icon: Instagram, href: site.socials.instagram, label: "Instagram", bg: INSTAGRAM_GRADIENT },
  { Icon: TikTok, href: site.socials.tiktok, label: "TikTok", bg: "#010101" },
  { Icon: WhatsApp, href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", bg: "#25d366" },
];

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {socials.map(({ Icon, href, label }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noreferrer"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 ring-1 ring-white/25 transition hover:bg-white/10 hover:text-white"
        >
          <Icon width={19} height={19} />
        </a>
      ))}
    </div>
  );
}
