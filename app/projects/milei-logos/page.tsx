import Image from 'next/image'
import Link from 'next/link'

export default function MileiLogos() {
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
          src="https://static01.nyt.com/images/2024/03/25/multimedia/25goni-ESP/21goni-wqfk-superJumbo.jpg?quality=75&auto=webp"
          alt="Milei Logos"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
            AI / Political Technology · 2026
          </p>
          <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
            Logos: Using AI to Hold Political Power Accountable
          </h1>
          <p className="text-base text-neutral-500 mt-4 max-w-xl">
            A multi-agent fact-checking pipeline for political speech.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Problem</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              Political speech is designed to persuade, not to inform. Javier Milei's economic speeches are a case study in this — dense with statistics, historical claims, and ideological assertions, all delivered with rhetorical force. Fact-checking them manually is slow, inconsistent, and often conflates two different problems: whether something is <em>factually true</em> and whether the argument is <em>logically valid</em>.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              A claim can be factually accurate but logically misleading. Standard fact-checkers collapse these into a single verdict, which obscures more than it reveals.
            </p>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Solution</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              Logos is a multi-agent pipeline that separates fact from logic — treating them as two distinct tracks that converge into a final verdict.
            </p>

            <div className="mt-10 flex flex-col gap-8">
              <div className="border-l-2 border-black pl-6">
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">① Orchestrator</p>
                <p className="text-sm leading-relaxed text-neutral-700">
                  Parses each speech segment and extracts up to 3 logical claims — labeling each by role (premise, conclusion, rhetorical filler) and domain (economy, inflation, debt, politics). The goal isn't to list sentences, but to map the argument's structure.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">② Workers — in parallel</p>
                <p className="text-sm leading-relaxed text-neutral-700">
                  Each claim is fact-checked independently via <code className="text-xs bg-neutral-100 px-1 py-0.5">asyncio.gather</code>. No claim waits for another — latency scales with the longest single call, not the total count. Each worker returns a verdict: <strong>TRUE</strong>, <strong>FALSE</strong>, <strong>MISLEADING</strong>, or <strong>UNVERIFIABLE</strong>.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">②½ Formalizer — in parallel</p>
                <p className="text-sm leading-relaxed text-neutral-700">
                  Simultaneously, each claim is formalized in predicate logic and assessed for validity — independent of whether it's factually true. A claim can be logically valid but empirically false. Keeping these tracks separate makes that distinction explicit.
                </p>
              </div>

              <div className="border-l-2 border-black pl-6">
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">③ Aggregator</p>
                <p className="text-sm leading-relaxed text-neutral-700">
                  Receives the original segment, all claims with roles, all fact-check verdicts, and all logic formalizations. Synthesizes a final report — flagging fallacies and rhetorical devices that only emerge when claims are read together (e.g. false dichotomy, non-sequitur).
                </p>
              </div>
            </div>

            <p className="text-base leading-loose text-neutral-800 mt-10">
              All LLM calls use <code className="text-xs bg-neutral-100 px-1 py-0.5">temperature=0</code> — same segment in, same analysis out. Logos has no political position. It only analyzes logic and facts.
            </p>
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Code</p>
          </div>
          <div className="md:col-span-8">
            <a
              href="https://github.com/hwnprc/milei-logos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm border-b border-black pb-px"
            >
              github.com/hwnprc/milei-logos →
            </a>
          </div>
        </div>
      </section>

      {/* Slide Deck */}
      <section className="px-8 md:px-16 py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Slides</p>
          </div>
          <div className="md:col-span-8 flex items-center gap-6">
            <a
              href="/papers/milei-logos-slides.pdf"
              download
              className="text-sm border-b border-black pb-px"
            >
              Download Slides
            </a>
          </div>
        </div>

        <div className="w-full border border-black">
          <iframe
            src="/papers/milei-logos-slides.pdf"
            className="w-full"
            style={{ height: '80vh' }}
            title="Milei Logos — Slide Deck"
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
