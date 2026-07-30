import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Stands Mistos",
  description: "Stands mistos: base modular octanorm combinada com marcenaria nos pontos de destaque da marca.",
};

export default function Page() {
  return <ServicePage svc={SERVICES.find((s) => s.slug === "stands-mistos")!} />;
}
