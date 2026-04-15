import Image from 'next/image'
import Link from 'next/link'

export default function PoliType() {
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
          src="https://media.istockphoto.com/id/1644251841/photo/tribal-politics.jpg?s=612x612&w=0&k=20&c=EBXuoAIqmb9T7DpT8JyyiPUGx_JbsY9xZ2dxXSi-n-0="
          alt="PoliType"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Civic Tech / Political Science · 2025
          </p>
          <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
            PoliType
          </h1>
          <p className="text-base text-neutral-500 mt-4 max-w-xl">
            Decode your politics through the lens of moral values.
          </p>
        </div>
      </section>

      {/* Thesis */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Thesis</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-relaxed font-medium text-neutral-800 border-l-2 border-black pl-6">
              "Political identity is not a single axis. The left–right spectrum is a compression artifact."
            </p>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Problem</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              Existing political typology tools — most notably the Political Compass — reduce complex political identities to a single 2D axis. You end up placed somewhere on a left–right, authoritarian–libertarian grid, and that's it.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              In Korean political discourse, this problem is even more acute. The conversation is dominated by a binary: progressive vs. conservative. But someone can hold left-leaning economic views while being socially traditional, or believe in strong state authority while supporting feminist policy. These dimensions are independent — collapsing them into one number destroys information.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              The deeper issue is explanatory: most tools tell you <em>what</em> you believe, but not <em>why</em>. Moral Foundation Theory (Graham, Haidt & Nosek, 2009) argues that political differences aren't about disagreeing on facts — they stem from people weighting different moral foundations differently: Care, Fairness, Loyalty, Authority, Purity. PoliType makes this visible.
            </p>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Solution</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              PoliType classifies political identity across four independent axes via 48 questions — producing a 4-letter type code (e.g. <strong>EPLA</strong>, <strong>RCAF</strong>) — like a political MBTI, but grounded in academic research.
            </p>

            <div className="mt-10 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-black">
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-[0.15em] text-neutral-400 font-normal">Axis</th>
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-[0.15em] text-neutral-400 font-normal">Left</th>
                    <th className="text-left py-3 text-xs uppercase tracking-[0.15em] text-neutral-400 font-normal">Right</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Economic', 'E — Egalitarianism / redistribution', 'R — Free market / libertarian'],
                    ['Societal', 'P — Progressive / diversity', 'C — Traditional / conservative'],
                    ['Authority', 'L — Libertarian / anti-authoritarian', 'A — Authoritarian / order-first'],
                    ['Gender', 'F — Feminist / structural equality', 'E — Equalist / individual equality'],
                  ].map(([axis, left, right]) => (
                    <tr key={axis} className="border-b border-neutral-200">
                      <td className="py-4 pr-6 font-medium text-neutral-800">{axis}</td>
                      <td className="py-4 pr-6 text-neutral-600">{left}</td>
                      <td className="py-4 text-neutral-600">{right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base leading-loose text-neutral-800 mt-10">
              Results are compared against research baselines from Moral Foundation Theory — showing how your moral profile (Care, Fairness, Loyalty, Authority, Purity) maps to your political type and how it compares to typical profiles across the spectrum.
            </p>
          </div>
        </div>
      </section>

      {/* Two Versions */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Versions</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8">

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Console App — Java</p>
              <p className="text-sm leading-relaxed text-neutral-700 mb-3">
                The original implementation. Runs in the terminal — answers 48 questions, receives a 4-letter type code, and sees a full moral foundation breakdown with score visualization.
              </p>
              <a
                href="https://github.com/hwnprc/politype"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs border-b border-black pb-px"
              >
                github.com/hwnprc/politype →
              </a>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Android App — Java</p>
              <p className="text-sm leading-relaxed text-neutral-700 mb-3">
                A full Android port with a multi-screen flow: Guide → Profile → 48 Questions → Result. Built in Java with Material Design, targeting Android 7.0+. Includes a visual moral foundation comparison against research baselines.
              </p>
              <a
                href="https://github.com/hwnprc/politype-android"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs border-b border-black pb-px"
              >
                github.com/hwnprc/politype-android →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Android + Console Demo */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="flex gap-12 items-start">

          {/* Android */}
          <div className="shrink-0">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">Android</p>
            <div className="flex gap-4">
              <div className="w-36 md:w-44">
                <div className="relative w-full aspect-[9/19] overflow-hidden">
                  <Image src="/politype-question.png" alt="PoliType question screen" fill className="object-contain" />
                </div>
                <p className="text-xs text-neutral-400 mt-2">Question screen</p>
              </div>
              <div className="w-36 md:w-44">
                <div className="relative w-full aspect-[9/19] overflow-hidden">
                  <Image src="/politype-result.png" alt="PoliType result screen" fill className="object-contain" />
                </div>
                <p className="text-xs text-neutral-400 mt-2">Result screen</p>
              </div>
            </div>
          </div>

          {/* Console Demo */}
          <div className="flex-1 min-w-0">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">Console Demo</p>
            <div className="border border-black">
              <video
                src="/politype-demo.mov"
                controls
                className="w-full"
                style={{ maxHeight: '60vh' }}
              />
            </div>
          </div>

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
