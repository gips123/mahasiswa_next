import type { ReactNode } from "react";

type HeaderProps = {
  title?: string;
  subtitle?: string;
  rightContent?: ReactNode;
};

export default function Header({
  title = "Dashboard",
  subtitle,
  rightContent,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-gray-500">{subtitle}</p> : null}
      </div>

      <div className="flex items-center gap-3">{rightContent}</div>
    </header>
  );
}
