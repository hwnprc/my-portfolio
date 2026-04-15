import Image from 'next/image'
import Link from 'next/link'

export default function DeliberativeDemocracy() {
  return (
    <div className="min-h-screen">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-black flex items-center justify-between px-8 md:px-16 h-16">
        <Link href="/" className="text-sm font-bold leading-[1.1] tracking-tight uppercase">Haewon<br />Park</Link>
        <Link href="/#projects" className="text-xs uppercase tracking-widest">← Back</Link>
      </nav>

      {/* Header */}
      <section className="px-8 md:px-16 pt-24 pb-16 border-b border-black">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
          Digital Democracy / AI · 2024 · Taiwan
        </p>
        <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
          Deliberative Democracy: AI for Inclusive Participation
        </h1>
        <p className="text-base text-neutral-500 mt-4 max-w-xl">
          Event Organizer & Moderator · AI Consensus
        </p>
        <p className="text-base font-medium text-neutral-800 border-l-2 border-black pl-6 mt-10 max-w-2xl">
          "One deliberation workshop. 600+ opinions. The bottleneck isn't participation — it's processing."
        </p>
      </section>


{/* About the Event */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Event</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              I organized and moderated a Fireside Discussion on AI and deliberative democracy, held within the vTaiwan and AI Consensus community. The session brought together panelists working at the intersection of civic technology, AI, and democratic participation.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              I structured the entire session — designing the flow, preparing the presentation materials, and coordinating each panelist around the central question: <em>can AI help make sense of a crowd without flattening it?</em>
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              Taiwan has been a global leader in deliberative democracy — through vTaiwan, g0v, and structured public workshops that have shaped actual legislation since the 2014 Sunflower Movement. This event examined what that model looks like when AI enters the process, and whether it helps or harms the quality of democratic participation.
            </p>
          </div>
        </div>
      </section>

      {/* What We Discussed */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Topics</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8">

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Broadcasting vs. Broad Listening</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Traditional deliberation collects opinions one-way and summarizes them top-down. AI tools like Talk to the City (TTTC) and Pol.is enable "Broad Listening" — clustering and synthesizing citizen voices rather than simply tallying them. The discussion examined where this distinction matters most.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">People-Centered Participation</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                AI can improve deliberative quality — but legitimacy requires human participation, not just efficiency. Algorithmic bias, digital divides, and data transparency are not edge cases. They are the design problem. The panel explored what "people-centered" AI governance actually means in practice.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Real-World Cases</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                The session drew on concrete examples: Taiwan's May 2024 protest (real-time opinion mapping via Pol.is QR codes in the streets), the Tokyo 2024 Governor election campaign of AI engineer Anno Takahiro (who used TTTC for broad-listening and received 154,638 votes as the #1 first-time candidate in his age group), and the OpenAI Democratic Inputs to AI grantee work — top 10 of 800+ applicants.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Lessons for Korea</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                The session explored what it would take to apply Taiwan's civic tech model in South Korea — and what prerequisites (civic infrastructure, institutional trust, open-source culture) must be in place before AI-assisted deliberation can scale.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Photos</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/deliberative-democracy-1.jpg"
                alt="Fireside Discussion — team"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              With Peter Cui, Shawn Hung and Gisele Chou at the AI Consensus event, Taipei 2024.
            </p>
          </div>
          <div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/deliberative-democracy-2.jpg"
                alt="Fireside Discussion — presentation"
                fill
                className="object-cover"
              />
            </div>
            <p className="text-xs text-neutral-400 mt-2">
              The full panel in front of the session slide — Mashbean, Gisele Chou, Peter Cui, Taka Shunsuke, and Zoey Tseng.
            </p>
          </div>
        </div>
      </section>

      {/* Slides */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Slides</p>
          </div>
          <div className="md:col-span-8 flex gap-8">
            <a href="/papers/deliberative-democracy-slides.pdf" download className="text-sm border-b border-black pb-px">
              Download — Main Deck
            </a>
            <a href="/papers/tttc-zoey-slides.pdf" download className="text-sm border-b border-black pb-px">
              Download — Talk to the City
            </a>
          </div>
        </div>

        <div className="w-full border border-black mb-8">
          <iframe
            src="/papers/deliberative-democracy-slides.pdf"
            className="w-full"
            style={{ height: '80vh' }}
            title="Deliberative Democracy — Main Slides"
          />
        </div>

        <div className="w-full border border-black">
          <iframe
            src="/papers/tttc-zoey-slides.pdf"
            className="w-full"
            style={{ height: '80vh' }}
            title="Talk to the City — Zoey Tseng"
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
