"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Calendar,
  Settings,
  ChevronDown,
  Building,
  UserCheck,
  Sparkles,
  Plus,
  BadgeDollarSign,
  User,
  ShoppingCart,
  FileChartColumn,
  CheckSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Define the navigation item type
type NavItem = {
  name: string;
  href: string;
  icon?: React.ReactNode;
  subItems?: NavItem[];
};

// Define the navigation items
const navItems: NavItem[] = [
  {
    name: "Events",
    href: "/dashboard/events",
    icon: <Calendar size={20} />,
  },
];

function NavItem({
  item,
  isActive,
  isOpen,
  onToggle,
  level = 0,
}: {
  item: NavItem;
  isActive: boolean;
  isOpen: boolean;
  onToggle: () => void;
  level?: number;
}) {
  const hasSubItems = item.subItems && item.subItems.length > 0;
  const pathname = usePathname();
  const [isSubOpen, setIsSubOpen] = useState(isOpen);

  useEffect(() => {
    setIsSubOpen(isOpen);
  }, [isOpen]);

  const handleToggle = () => {
    if (hasSubItems) {
      setIsSubOpen(!isSubOpen);
    }
    onToggle();
  };

  const isActiveOrHasActiveChild =
    isActive ||
    (hasSubItems &&
      item.subItems!.some((subItem) => pathname?.startsWith(subItem.href)));

  return (
    <>
      <li className={cn(level === 0 ? "" : "pl-4")}>
        {hasSubItems ? (
          <div
            className={cn(
              "flex items-center justify-between p-2 text-gray-600 rounded-md hover:bg-gray-100 cursor-pointer transition-colors",
              isActiveOrHasActiveChild && "bg-gray-100 font-semibold"
            )}
            onClick={handleToggle}
          >
            <div className="flex items-center">
              {item.icon}
              <span className="ml-2 select-none">{item.name}</span>
            </div>
            <motion.div
              initial={false}
              animate={{ rotate: isSubOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </div>
        ) : (
          <Link
            href={item.href}
            className={cn(
              "flex items-center p-2 text-gray-600 hover:bg-gray-100 rounded-md space-x-2 transition-colors",
              isActive &&
                "bg-primary-light text-primary hover:bg-primary hover:text-white"
            )}
          >
            {item.icon}
            <span className="select-none">{item.name}</span>
          </Link>
        )}
        <AnimatePresence initial={false}>
          {hasSubItems && isSubOpen && (
            <motion.ul
              initial="collapsed"
              animate="open"
              exit="collapsed"
              variants={{
                open: { opacity: 1, height: "auto" },
                collapsed: { opacity: 0, height: 0 },
              }}
              transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
              className="mt-2 space-y-1 overflow-hidden"
            >
              {item.subItems!.map((subItem) => (
                <NavItem
                  key={subItem.href}
                  item={subItem}
                  isActive={pathname === subItem.href}
                  isOpen={false}
                  onToggle={() => {}}
                  level={level + 1}
                />
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </li>
    </>
  );
}

export default function DashboardNav({ isOpen }: { isOpen: boolean }) {
  const pathname = usePathname();
  const [openNavItem, setOpenNavItem] = useState<string | null>(null);

  // Determine which nav items to use based on role

  useEffect(() => {
    // Set the initial open nav item based on the current path
    const currentOpenItem = navItems.find((item) =>
      pathname?.startsWith(item.href)
    );
    if (currentOpenItem) {
      setOpenNavItem(currentOpenItem.name);
    }
  }, [pathname, navItems]);

  const handleNavItemToggle = (itemName: string) => {
    setOpenNavItem((prevOpen) => (prevOpen === itemName ? null : itemName));
  };

  return (
    <aside
      className={cn(
        "overflow-y-auto fixed left-0 top-0 h-screen w-64 bg-white border-r z-50 transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex flex-col h-full">
        <nav className="flex-grow flex flex-col py-6 px-4">
          <Link href="/dashboard/events/create" className="w-full">
            <Button variant={"outline"} className="w-full">
              <Plus size={16} className="mr-2" /> Create New Event
            </Button>
          </Link>
          <ul className="space-y-2 py-4">
            {navItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                isActive={Boolean(
                  pathname?.startsWith(item.href) ||
                    (item.subItems &&
                      item.subItems.some((subItem) =>
                        pathname?.startsWith(subItem.href)
                      ))
                )}
                isOpen={openNavItem === item.name}
                onToggle={() => handleNavItemToggle(item.name)}
              />
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
