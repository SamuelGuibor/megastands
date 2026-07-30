import Link from "next/link";
import AdminNav from "@/components/AdminNav";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div className="wrap">
          <div className="brand-row">
            <Link href="/admin/dashboard">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo-img" src="/logo.png" alt="Mega Stands — Painel" width={681} height={366} />
            </Link>
          </div>
          <AdminNav />
        </div>
      </div>
      <div className="admin-main">
        <div className="wrap">{children}</div>
      </div>
    </div>
  );
}
