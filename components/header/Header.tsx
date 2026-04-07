import Breadcrumbs from "@/components/header/Breadcrumbs";
import ProfileDropdown from "@/components/header/ProfileDropdown";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 md:px-6">
      <Breadcrumbs />
      <ProfileDropdown />
    </header>
  );
}
