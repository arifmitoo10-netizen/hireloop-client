import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  Building2,
  Sparkles,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react"

import heroDots from "@/app/images/hero-dots.png"
import { HeroSearch } from "@/components/home/hero-search"

const trendingPositions = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
]

const stats: Array<{ value: string; label: string; icon: LucideIcon }> = [
  { value: "50K", label: "Active Jobs", icon: Briefcase },
  { value: "12K", label: "Companies", icon: Building2 },
  { value: "2M", label: "Job Seekers", icon: Users },
  { value: "97%", label: "Satisfaction Rate", icon: Star },
]

export function Hero() {
  return (
    <section className="relative pb-24 sm:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={heroDots}
          alt=""
          width={1180}
          height={731}
          priority
          className="absolute top-[430px] left-1/2 w-[1180px] max-w-none -translate-x-1/2 opacity-60 blur-[1px] select-none sm:top-[538px]"
        />
        <div className="absolute top-[780px] left-1/2 h-[900px] w-[1500px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(92,83,254,0.24),transparent)] blur-[80px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-[#010103] to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[832px] px-4 pt-24 sm:px-6 sm:pt-32 lg:pt-44">
        <div className="flex items-center justify-center">
          <span className="hidden h-px w-16 bg-linear-to-r from-transparent to-white/25 sm:block" />
          <div className="inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-linear-to-r from-[#474747] to-[#010102] px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:h-12 sm:gap-3 sm:px-5 lg:h-[50px] lg:gap-4 lg:px-6">
            <Sparkles
              className="size-4 shrink-0 text-[#a9a3ff] sm:size-5 lg:size-6"
              aria-hidden
            />
            <span className="font-mono text-sm text-white/90 sm:text-base lg:text-xl">
              50,000+ new jobs this month
            </span>
          </div>
          <span className="hidden h-px w-16 bg-linear-to-l from-transparent to-white/25 sm:block" />
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-[40px] leading-[1.12] font-bold tracking-[-0.02em] text-balance text-white sm:text-5xl lg:text-[56px] lg:leading-[1.15]">
            Find Your Dream Job Today
          </h1>
          <p className="max-w-[784px] font-heading text-base leading-relaxed text-white/70 sm:text-lg lg:text-xl">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>
        </div>

        <HeroSearch />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
          <span className="font-heading text-sm text-white/70">
            Trending Position
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {trendingPositions.map((position) => (
              <Link
                key={position}
                href={`/jobs?q=${encodeURIComponent(position)}`}
                className="rounded-full border border-white/10 bg-[#1a1a1b] px-3 py-1.5 font-heading text-sm text-white transition-colors hover:border-white/20 hover:bg-[#242427] focus-visible:ring-2 focus-visible:ring-[#7c75ff]/70 focus-visible:outline-none"
              >
                {position}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-32 w-full max-w-[1368px] px-4 sm:mt-48 sm:px-6 lg:mt-[358px]">
        <p className="mx-auto max-w-[600px] text-center font-instrument text-2xl leading-[1.3] font-medium tracking-[-1px] text-white/70 sm:text-3xl lg:text-[40px]">
          Assisting over 15,000 job seekers find their dream positions.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex h-[220px] flex-col justify-between rounded-2xl border border-white/10 bg-linear-to-br from-[#010102] to-[#313131] p-6 sm:h-[254px]"
            >
              <Icon
                className="size-6 text-white/90"
                strokeWidth={1.5}
                aria-hidden
              />
              <div>
                <p className="font-display text-5xl leading-[1.15] font-semibold text-white lg:text-[56px]">
                  {value}
                </p>
                <p className="mt-4 text-base text-white/90 lg:text-lg">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
