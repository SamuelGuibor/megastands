import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Camarins & Projetos Especiais",
  description: "Camarins para shows, quiosques e cenografia — estruturas confortáveis montadas no cronograma do evento.",
};

export default function Page() {
  return <ServicePage svc={SERVICES.find((s) => s.slug === "stands-camarins")!} />;
}
