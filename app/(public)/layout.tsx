import { SiteHeader } from "@/components/site-header"

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="relative flex min-h-svh flex-col overflow-clip bg-[#010103] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[1100px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(92,83,254,0.22),transparent_75%)]" />
        <div className="absolute top-[-420px] left-1/2 h-[900px] w-[1500px] -translate-x-1/2 rounded-full bg-[#5c53fe]/25 blur-[180px]" />
        <div className="absolute top-[-220px] left-[18%] h-[520px] w-[720px] rounded-full bg-[#dc02ce]/10 blur-[160px]" />
      </div>

      <SiteHeader />
      <main className="relative flex-1">{children}</main>
    </div>
  )
}
