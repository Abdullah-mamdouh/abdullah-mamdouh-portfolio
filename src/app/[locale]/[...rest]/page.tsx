import { notFound } from "next/navigation";

/**
 * Unknown paths under a locale. With no static params and `dynamicParams = false`,
 * Next.js serves the prerendered app/not-found.tsx page with a 404 status.
 */
export const dynamicParams = false;

export function generateStaticParams(): { locale: string; rest: string[] }[] {
  return [];
}

export default function CatchAllPage() {
  notFound();
}
