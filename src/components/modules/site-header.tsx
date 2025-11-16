"use client";

import { ThemeSwitcher } from "@/components/modules/theme-switcher";
import { SidebarTrigger } from "@/components/ui/sidebar";

// group-has-data-[collapsible=icon]/sidebar-wrapper:h-12
export default function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 backdrop-blur flex h-12 shrink-0 justify-between border-b items-center px-2.5 gap-2 transition-[width,height] ease-linear ">
      <SidebarTrigger />
      <ThemeSwitcher />
    </header>
  );
}
