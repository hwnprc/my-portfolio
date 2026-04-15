import Image from 'next/image'
import Link from 'next/link'

export default function NobodyCanStopThem() {
  return (
    <div className="min-h-screen">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-black flex items-center justify-between px-8 md:px-16 h-16">
        <Link href="/" className="text-sm font-bold leading-[1.1] tracking-tight uppercase">Haewon<br />Park</Link>
        <Link href="/#projects" className="text-xs uppercase tracking-widest">← Back</Link>
      </nav>

      {/* Header */}
      <section className="relative px-8 md:px-16 pt-24 pb-16 overflow-hidden">
        <Image
          src="https://images.newscientist.com/wp-content/uploads/2024/07/01154131/SEI_211161300.jpg?width=1674"
          alt="Taiwan Digital Democracy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Digital Democracy / Civic Tech · 2024
          </p>
          <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
            Nobody Can Stop Them: Taiwan's Digital Democracy, Civic Hacking, and Lessons for East Asia
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Overview</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              How did a small island under constant threat from China build one of the world's most vibrant civic tech cultures — and what can South Korea learn from it?
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              Written during a 4-month stay in Taiwan, this research draws on firsthand participation in g0v hackathons, conversations with 50+ g0v community members, a self-organized Fireside Discussion on AI and deliberative democracy at the Asia Blockchain Summit, and a meeting with g0v ethnographer Professor Mei-chun Lee (UC Davis).
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              The paper examines Taiwan's digital democracy through the g0v civic hacker movement, the 2014 Sunflower Movement, and the Plurality framework by Glen Weyl and Audrey Tang — arguing that Taiwan's model is not a template to copy but a mirror for other democracies to find their own path.
            </p>
          </div>
        </div>
      </section>

      {/* PDF Viewer */}
      <section className="px-8 md:px-16 py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Paper</p>
          </div>
          <div className="md:col-span-8 flex items-center gap-6">
            <a
              href="/papers/nobody-can-stop-them.pdf"
              download
              className="text-sm border-b border-black pb-px"
            >
              Download PDF
            </a>
          </div>
        </div>

        <div className="w-full border border-black">
          <iframe
            src="/papers/nobody-can-stop-them.pdf"
            className="w-full"
            style={{ height: '80vh' }}
            title="Nobody Can Stop Them — Full Paper"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-16 py-8 border-t border-black flex items-center justify-between">
        <span className="text-xs text-neutral-400">© 2026 Haewon Park</span>
        <Link href="/#projects" className="text-xs text-neutral-400">← Back to Projects</Link>
      </footer>

    </div>
  )
}
