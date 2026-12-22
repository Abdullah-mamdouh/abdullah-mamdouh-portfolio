import { profile } from "@/data/profile";
import { locales } from "@/i18n/config";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Abdullah Mamdouh — Senior Flutter Developer | Software Engineer";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: profile.socials.github.replace("https://", ""),
    title: profile.name.en,
    subtitle: profile.title.en,
    tags: ["Flutter", "Dart", "Clean Architecture", "BLoC", "Firebase", "Payments"],
  });
}
