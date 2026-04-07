"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const labelMap: Record<string, string> = {
  dashboard: "Dashboard",
  mahasiswa: "Mahasiswa",
  students: "Mahasiswa",
  add: "Tambah Mahasiswa",
  tambah: "Tambah Mahasiswa",
  edit: "Edit Mahasiswa",
  profile: "Profile Mahasiswa",
};

function toLabel(segment: string) {
  if (labelMap[segment]) return labelMap[segment];
  if (/^\d+$/.test(segment)) return `ID ${segment}`;
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

export default function Breadcrumbs() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const protectedSegments = segments.filter((segment) => segment !== "(protected)");

  const crumbs = protectedSegments.map((segment, index) => {
    const href = `/${protectedSegments.slice(0, index + 1).join("/")}`;
    return {
      href,
      label: toLabel(segment),
      isLast: index === protectedSegments.length - 1,
    };
  });

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
      <Link href="/dashboard" className="text-gray-500 hover:text-gray-900">
        Home
      </Link>

      {crumbs.map((crumb) => (
        <span key={crumb.href} className="flex items-center gap-2">
          <span className="text-gray-400"> -</span>
          {crumb.isLast ? (
            <span className="font-medium text-gray-900">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="text-gray-500 hover:text-gray-900">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}