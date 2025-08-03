"use client";

import { Building2, LogOut, Settings, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AlignJustify } from "lucide-react";
import { useState } from "react";

const DashboardHeader = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const pathname = usePathname();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleClick = () => {
    onMenuClick();
  };

  let backButtonLink = "/dashboard";
  if (pathname?.startsWith("/dashboard/event")) {
    backButtonLink = "/dashboard/events";
  }

  return (
    <header className="bg-white border-b px-4 h-20 flex justify-between items-center sticky top-0 z-50">
      <div className="flex gap-4">
        <Button variant="ghost" size="icon" onClick={handleClick}>
          <AlignJustify className="h-4 w-4" />
        </Button>
      </div>

      <div className={cn("flex items-center gap-4 h-full")}>
        <div className="flex h-full items-center px-4 border-l">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <p className="font-medium text-gray-800 line-clamp-1">
                  John Doe
                </p>
                <p className="text-gray-500 line-clamp-1">
                  john.doe@example.com
                </p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex justify-between">
                  My Account
                  <Badge className="capitalize inline-block">Admin</Badge>
                </DropdownMenuLabel>
                <DropdownMenuItem disabled>1234567890</DropdownMenuItem>
                <DropdownMenuItem disabled>
                  <Building2 className="mr-2 h-4 w-4" />
                  <span className="line-clamp-1">Sudo127</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link href="/dashboard/settings" className="flex w-full">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="flex w-full">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you sure you want to log out?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        You will be signed out of your account and redirected to
                        the home page.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <Button onClick={() => {}} variant="destructive">
                        Log out
                      </Button>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
