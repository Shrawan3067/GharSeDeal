"use client";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

// Routes where the sidebar should NOT appear
const NO_SIDEBAR_ROUTES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/chat",
  "/post",
  "/dashboard",
  "/profile",
  "/notifications",
  "/listing",
  "/advertise",
  "/boost",
];

function shouldShowSidebar(pathname) {
  if (!pathname) return false;
  // Hide sidebar on excluded routes
  for (const route of NO_SIDEBAR_ROUTES) {
    if (pathname === route || pathname.startsWith(route + "/")) {
      return false;
    }
  }
  return true;
}

export default function LayoutShell({ children }) {
  const pathname = usePathname();
  const showSidebar = shouldShowSidebar(pathname);

  // On pages with the sidebar, wrap content in a flex layout
  if (showSidebar) {
    return (
      <div className="flex gap-2 sm:gap-2 md:gap-4 min-w-0">
        <Sidebar />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    );
  }

  // Pages without sidebar get raw children
  return <>{children}</>;
}
