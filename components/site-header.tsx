"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import logo from "@/app/images/logo.png"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Companies", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
] as const

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c75ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#222222]"

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="relative z-50 px-4 pt-4 sm:px-6 sm:pt-6">
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-4 rounded-2xl bg-[#222222] px-4 shadow-[0_1px_2px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.04)] ring-1 ring-white/[0.07] sm:h-[74px] sm:px-6">
        <Link
          href="/"
          aria-label="HireLoop home"
          className={cn("shrink-0 rounded-lg", focusRing)}
        >
          <Image
            src={logo}
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-8 w-auto sm:h-11"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <nav aria-label="Main" className="flex items-center gap-8 xl:gap-10">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-2 text-base tracking-[-0.2px] text-white/80 transition-colors hover:text-white",
                    focusRing,
                    active && "font-semibold text-white"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <span aria-hidden className="h-6 w-px bg-white/20" />

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "h-[52px] rounded-xl px-5 text-[17px] font-semibold text-[#7c75ff] hover:bg-white/5 hover:text-[#a9a3ff]",
                focusRing
              )}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-[52px] rounded-xl bg-[#5c53fe] px-5 text-[17px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#6a62ff]",
                focusRing
              )}
            >
              Get Started
            </Link>
          </div>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Open navigation menu"
                className={cn(
                  "size-10 text-white hover:bg-white/10 lg:hidden",
                  focusRing
                )}
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>

          <SheetContent
            side="right"
            showCloseButton
            className="w-[min(22rem,88vw)] border-white/10 bg-[#18181b] text-white sm:max-w-sm [&_[data-slot=sheet-close]]:text-white [&_[data-slot=sheet-close]]:hover:bg-white/10"
          >
            <SheetHeader className="border-b border-white/10 px-6 py-5">
              <Link
                href="/"
                aria-label="HireLoop home"
                className={cn("w-fit rounded-lg", focusRing)}
              >
                <Image
                  src={logo}
                  alt="HireLoop"
                  width={154}
                  height={44}
                  className="h-9 w-auto"
                />
              </Link>
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Browse HireLoop pages and access your account.
              </SheetDescription>
            </SheetHeader>

            <nav
              aria-label="Mobile"
              className="flex flex-col gap-1 px-3 py-4"
            >
              {navItems.map((item) => {
                const active = isActive(pathname, item.href)

                return (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "rounded-lg px-3 py-3 text-base text-white/75 transition-colors hover:bg-white/5 hover:text-white",
                          focusRing,
                          active && "bg-white/10 font-semibold text-white"
                        )}
                      />
                    }
                  >
                    {item.label}
                  </SheetClose>
                )
              })}
            </nav>

            <SheetFooter className="mt-auto gap-3 border-t border-white/10 p-4">
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/login"
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "lg" }),
                      "h-11 w-full rounded-xl text-base font-semibold text-[#8b85ff] hover:bg-white/5 hover:text-[#b3aeff]",
                      focusRing
                    )}
                  />
                }
              >
                Sign In
              </SheetClose>
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/register"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "h-11 w-full rounded-xl bg-[#5c53fe] text-base font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#6a62ff]",
                      focusRing
                    )}
                  />
                }
              >
                Get Started
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
