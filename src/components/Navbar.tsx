"use client";

import Link from "next/link";
import { Menu, Package, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container mx-auto flex h-16 items-center gap-6 px-4">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Package className="h-6 w-6" />
          <span className="text-sm font-bold sm:text-lg">Alamahi</span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>

              <NavigationMenuContent>
                <div className="w-64 space-y-1 p-3">
                  <Link
                    href="/products"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    All Products
                  </Link>

                  <Link
                    href="/categories"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    Categories
                  </Link>

                  <Link
                    href="/featured"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    Featured
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Company</NavigationMenuTrigger>

              <NavigationMenuContent>
                <div className="w-56 space-y-1 p-3">
                  <Link
                    href="/about"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    About
                  </Link>

                  <Link
                    href="/blog"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    Blog
                  </Link>

                  <Link
                    href="/contact"
                    className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    Contact
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Search */}
        <div className=" flex-1 lg:flex">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              type="search"
              placeholder="Search products..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost">Log in</Button>

          <Button>Sign up</Button>
        </div>

        {/* Mobile Menu */}
        <div className="ml-auto lg:hidden">
          <Sheet>
            <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-accent">
              <Menu className="h-5 w-5" />
            </SheetTrigger>

            <SheetContent side="right" className="w-80">
              <div className="mt-6 space-y-6">
                {/* Mobile Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="pl-10"
                  />
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-1">
                  <Link
                    href="/products"
                    className="rounded-md px-3 py-2 transition-colors hover:bg-accent"
                  >
                    Products
                  </Link>

                  <Link
                    href="/categories"
                    className="rounded-md px-3 py-2 transition-colors hover:bg-accent"
                  >
                    Categories
                  </Link>

                  <Link
                    href="/about"
                    className="rounded-md px-3 py-2 transition-colors hover:bg-accent"
                  >
                    About
                  </Link>

                  <Link
                    href="/blog"
                    className="rounded-md px-3 py-2 transition-colors hover:bg-accent"
                  >
                    Blog
                  </Link>

                  <Link
                    href="/contact"
                    className="rounded-md px-3 py-2 transition-colors hover:bg-accent"
                  >
                    Contact
                  </Link>
                </nav>

                {/* Auth Buttons */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    Log in
                  </Button>

                  <Button className="w-full">
                    Sign up
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}