"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import DashboardNav from "./(components)/dashboard-nav";
import DashboardHeader from "./(components)/dashboard-header";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleMenuClick = () => {
    console.log("Menu clicked");
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <DashboardHeader onMenuClick={handleMenuClick} />
      {isNavOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsNavOpen(false)}
        />
      )}
      <DashboardNav isOpen={isNavOpen} />
      <div className={cn("flex-1 flex flex-col")}>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
