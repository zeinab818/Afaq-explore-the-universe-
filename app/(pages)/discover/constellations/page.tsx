
import type { Metadata } from "next";
import ConstellationsExplorer from "@/components/discover/constellations/ConstellationsExplorer";
import { getServerI18n } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { isRtl } = await getServerI18n();
  return isRtl
    ? {
        title: "الكوكبات النجمية | آفاق",
        description:
          "استكشف الكوكبات النجمية، وتعرّف على ألمع نجومها، وشاهد سماء الليل من موقعك.",
      }
    : {
        title: "Constellations | Āfāq",
        description:
          "Explore the constellations, discover their brightest stars, and see the night sky from your location.",
      };
}

export default function ConstellationsPage() {
  return <ConstellationsExplorer />;
}
