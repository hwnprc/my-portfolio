import Image from 'next/image'
import Link from 'next/link'

export default function AICHackathon() {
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
          src="/hackathon-thumbnail.jpg"
          alt="Students @ AI Seoul Hackathon"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Civic Tech / AI · 2025 · Seoul
          </p>
          <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
            Students @ AI Seoul Hackathon
          </h1>
          <p className="text-base text-neutral-500 mt-4 max-w-xl">
            Partner Lead · AI Consensus · Seoul 2025
          </p>
          <p className="text-base font-medium text-neutral-800 border-l-2 border-black pl-6 mt-10 max-w-2xl">
            "We don't need to wait to be experts to make an impact. When students are trusted with real problems, they rise."
          </p>
        </div>
      </section>

      {/* About */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">The Event</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-loose text-neutral-800">
              The Students @ AI Seoul Hackathon was a 24-hour civic AI hackathon. 90 students from Korea and around the world were selected from 150+ applicants to build real prototypes for real challenges.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              Organized by AI Consensus, the event ran across two venues: onboarding and pitches at AWS HQ Seoul, and the overnight build at Elice Lab Seongsu. Teams worked across four tracks: Education, Application, Workspace, and Civic Innovation. Each track was grounded in a challenge posed by a real partner organization.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              Partners included Upstage, LikeLion, Perplexity, K-BioX, Code for Korea, and Parti. Mentors from AI research and product strategy joined overnight. Every team pitched on day two: a 4-minute elevator pitch judged on clarity, impact, creativity, and user understanding.
            </p>
          </div>
        </div>
      </section>

      {/* My Role */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">My Role</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8">

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Partner Coordination</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                I was responsible for sourcing and onboarding civic tech partners. I reached out to Code for Korea and Parti, communicated with their communities, and worked with them to define the challenge questions for the hackathon — bridging the gap between what organizations needed and what students could realistically build in 24 hours.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Code for Korea — Disaster Alert Challenge</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                The challenge asked: how might we leverage AI to enhance accessibility of disaster information for vulnerable populations — the elderly, disabled, and children — who struggle with Korea's existing emergency alert infrastructure? The grand prize winner, Team CodeWave, built a disaster alert system delivering customized emergency info via voice, SMS, and map guidance.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Parti — Civic Platform Moderation Challenge</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Parti's challenge focused on AI-assisted content moderation for civic digital spaces — detecting hate speech and disinformation while upholding a code of conduct that enables respectful public deliberation. Teams were given Parti's own flagged content data as a training resource.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Winners */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Highlights</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Grand Prize — CodeWave (Code for Korea)</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                A disaster alert system delivering customized emergency information to vulnerable users via voice, SMS, and map guidance — built on publicly available government safety data.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Tech for Good Prize — Hermex</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Interactive YouTube learning with GenAI — a tutor that pauses with you, asks questions, and helps you focus while watching educational content.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Other Standouts</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Home Sweet Home (automated housing alert system for Korea's notoriously complex rental market), Resume Git (GitHub activity → dynamic resume), and K-BioX Sphere (academic similarity graph connecting Korean researchers abroad).
              </p>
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
