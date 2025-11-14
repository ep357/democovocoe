'use client'

import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import ThemeToggle from "../theme-toggle";
import { NavigationMenuItem, NavigationMenuLink } from "../ui/navigation-menu";
import { useRouter } from "next/navigation";
import { useNavigate } from "react-router"
import Link from "next/link";
import { LogIn } from "lucide-react";

const Navbar = () => {
  const router = useRouter();
  return (
    <nav className="fixed z-10 top-6 inset-x-4 h-14 xs:h-16 bg-background/50 backdrop-blur-sm border dark:border-slate-700/70 max-w-screen-xl mx-auto rounded-[7px]">
      <div className="h-full flex items-center justify-between mx-auto px-4">
       
       
        <h1 className="text-2xl font-bold">Congruention</h1>


        {/* Desktop Menu */}
        <NavMenu className="hidden md:block rounded-[7px]" />

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" className="hidden sm:inline-flex" onClick={() => router.push("/login")}>
            Sign In
          </Button>
         
          <Button className="hidden xs:inline-flex" onClick={() => router.push("/signu")}>Get Started</Button>

          {/* Mobile Menu */}
          <div className="md:hidden rounded-[7px]">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
