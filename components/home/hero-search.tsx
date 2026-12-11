"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Search } from "lucide-react"

import { Button } from "@/components/ui/button"

export function HeroSearch() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [location, setLocation] = useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const params = new URLSearchParams()
    const trimmedQuery = query.trim()
    const trimmedLocation = location.trim()

    if (trimmedQuery) params.set("q", trimmedQuery)
    if (trimmedLocation) params.set("location", trimmedLocation)

    const search = params.toString()
    router.push(search ? `/jobs?${search}` : "/jobs")
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="mt-12 flex w-full flex-col gap-2 rounded-2xl border border-white/20 bg-[#101010] p-2 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] sm:flex-row sm:items-center sm:gap-0"
    >
      <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-lg px-3 transition-colors focus-within:bg-white/[0.04]">
        <Search className="size-5 shrink-0 text-white/70" aria-hidden />
        <label htmlFor="hero-query" className="sr-only">
          Job title, skill, or company
        </label>
        <input
          id="hero-query"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Job title, skill or company"
          autoComplete="off"
          className="h-full w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/70"
        />
      </div>

      <span aria-hidden className="hidden h-6 w-px shrink-0 bg-white/20 sm:block" />

      <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-lg px-3 transition-colors focus-within:bg-white/[0.04]">
        <MapPin className="size-5 shrink-0 text-white/70" aria-hidden />
        <label htmlFor="hero-location" className="sr-only">
          Location or remote
        </label>
        <input
          id="hero-location"
          name="location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Location or Remote"
          autoComplete="off"
          className="h-full w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-white/70"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        aria-label="Search jobs"
        className="h-12 w-full gap-2 rounded-xl bg-[#5c53fe] px-4 text-base font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#6a62ff] sm:ml-1 sm:w-12 sm:px-0"
      >
        <Search className="size-5" aria-hidden />
        <span className="sm:hidden">Search jobs</span>
      </Button>
    </form>
  )
}
