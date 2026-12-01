import { SiteNavbar } from "@/components/ui/site-navbar";
import { navItems, mobileGroups } from "@/lib/nav";

export default function Home() {
  return (
    <main id="top" className="relative bg-base">
      <SiteNavbar navItems={navItems} mobileGroups={mobileGroups} />

      <section id="tentang" className="mx-auto max-w-6xl px-4 sm:px-6 pt-24 pb-32 min-h-[70vh]">
        <h1 className="font-hero text-3xl sm:text-5xl font-bold tracking-tight">
          Aplikasi Android buatan sendiri.
        </h1>
        <p className="mt-5 max-w-xl text-ink-muted">
          Halaman awal. Navbar, menu, dan font sudah terpasang. Bagian lain tinggal ditambahkan di sini.
        </p>
        <span className="mt-8 inline-block font-accent text-sm font-semibold text-ink-dim">
          Font aksen: Space Grotesk
        </span>
      </section>

      <section id="aplikasi" className="mx-auto max-w-6xl px-4 sm:px-6 py-24 min-h-[60vh] text-ink-muted">
        <div id="gratis" className="scroll-mt-24">Aplikasi gratis (placeholder)</div>
        <div id="berbayar" className="mt-16 scroll-mt-24">Aplikasi berbayar (placeholder)</div>
      </section>

      <section id="kontak" className="mx-auto max-w-6xl px-4 sm:px-6 py-24 min-h-[60vh] text-ink-muted">
        Kontak (placeholder)
      </section>
    </main>
  );
}
