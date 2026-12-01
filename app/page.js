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
          Developer aplikasi Android
        </span>
      </section>

      <section id="aplikasi" className="mx-auto max-w-6xl px-4 sm:px-6 py-24 min-h-[60vh] text-ink-muted">
        <div id="gratis" className="scroll-mt-24">
          <span className="font-accent text-sm font-semibold text-ink-dim">Gratis</span>
          <p className="mt-2 font-body text-base">Aplikasi gratis (placeholder)</p>
        </div>
        <div id="berbayar" className="mt-16 scroll-mt-24">
          <span className="font-accent text-sm font-semibold text-ink-dim">Berbayar</span>
          <p className="mt-2 font-body text-base">Aplikasi berbayar (placeholder)</p>
        </div>
      </section>

      <section id="kontak" className="mx-auto max-w-6xl px-4 sm:px-6 py-24 min-h-[60vh] text-ink-muted">
        <h2 className="font-hero text-2xl font-bold text-ink">Kontak</h2>
        <p className="mt-3 font-body">Email, WhatsApp, dan GitHub (placeholder)</p>
      </section>
    </main>
  );
}
