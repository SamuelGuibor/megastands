import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { SERVICES } from "@/lib/services";

// Galeria vem do banco (painel admin): renderiza a cada acesso para upload/
// exclusao aparecerem na hora, sem esperar rebuild.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stands Construídos",
  description: "Stands construídos sob medida em madeira, vidro, MDF, ferro e dry wall para feiras e eventos.",
};

export default function Page() {
  return <ServicePage svc={SERVICES.find((s) => s.slug === "stands-construidos")!} />;
}
