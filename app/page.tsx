import Image from 'next/image'
import Link from 'next/link'
import NavScrolled from './components/NavScrolled'
import FadeIn from './components/FadeIn'
import AnimatedLink from './components/AnimatedLink'
import HeroTitle from './components/HeroTitle'
import ScrollToHash from './components/ScrollToHash'

const projects = [
  { id: '01', title: 'Logos: AI for Political Accountability', category: 'AI / Political Technology', year: '2026', country: 'Argentina', description: 'A multi-agent pipeline that parses political speech into logical claims, fact-checks each in parallel, and formalizes verdicts in predicate logic — built to interrogate Milei\'s economic arguments.', image: 'https://static01.nyt.com/images/2024/03/25/multimedia/25goni-ESP/21goni-wqfk-superJumbo.jpg?quality=75&auto=webp', href: '/projects/milei-logos' },
  { id: '02', title: 'Nobody Can Stop Them', category: 'Digital Democracy / Civic Tech', year: '2024', country: 'Taiwan', description: 'How Taiwan built one of the world\'s most vibrant civic tech cultures — and what South Korea can learn from it. Based on 4 months in Taiwan, g0v hackathon participation, 50+ interviews, and the Plurality framework by Weyl & Tang.', image: 'https://images.newscientist.com/wp-content/uploads/2024/07/01154131/SEI_211161300.jpg?width=1674', href: '/projects/nobody-can-stop-them' },
  { id: '03', title: 'Argentina Crypto Ecosystem', category: 'Economics / Crypto Research', year: '2025', country: 'Argentina', description: 'Argentina ranks among the world\'s top crypto-adopting countries — but field research reveals a structural illusion. Most users don\'t know they\'re on a blockchain. The technology has been adopted; trust has not transferred.', image: 'https://www.shutterstock.com/image-photo/one-hand-hold-bitcoin-btc-600nw-2199963807.jpg', href: '/projects/argentina-crypto' },
  { id: '04', title: 'PoliType', category: 'Civic Tech / Political Science', year: '2025', country: 'Korea', description: 'Political identity is not a single axis. PoliType classifies your politics into 16 types across four independent dimensions — grounded in Moral Foundation Theory — built as both a console app and Android app.', image: 'https://media.istockphoto.com/id/1644251841/photo/tribal-politics.jpg?s=612x612&w=0&k=20&c=EBXuoAIqmb9T7DpT8JyyiPUGx_JbsY9xZ2dxXSi-n-0=', href: '/projects/politype' },
  { id: '05', title: 'Deliberative Democracy: AI for Inclusive Participation', category: 'Digital Democracy / AI', year: '2024', country: 'Taiwan', description: 'Organized and moderated a Fireside Discussion on AI and deliberative democracy at the AI Consensus community — examining how AI tools like TTTC and Pol.is can scale citizen participation without flattening minority voices.', image: '/deliberative-democracy-2.jpg', href: '/projects/deliberative-democracy' },
  { id: '06', title: 'Students @ AI Seoul Hackathon', category: 'Civic Tech / AI', year: '2025', country: 'Korea', description: 'Organized and led partner coordination for a 24-hour civic AI hackathon in Seoul. Brought in Code for Korea and Parti as challenge sponsors and co-designed challenge questions with their communities. 90 participants, 6 partner orgs, 1 overnight build.', image: '/hackathon-thumbnail.jpg', href: '/projects/aic-hackathon' },
]


export default function Home() {
  return (
    <div data-scroll-container className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      <ScrollToHash />

      {/* Nav */}
      <NavScrolled links={[
        { label: 'About', href: '#about' },
        { label: 'Projects', href: '#projects' },
        { label: 'Contact', href: '#contact' },
      ]} />

      {/* Hero + About */}
      <section id="about" className="snap-start h-screen px-8 md:px-16 pt-24 pb-16 border-b border-black flex flex-col justify-center">
        <HeroTitle />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8">
            <FadeIn delay={150}>
              <p className="text-lg leading-loose">
                <strong>Haewon Park</strong> — student at <a href="https://www.minerva.edu/" className="border-b border-black pb-px">Minerva University</a>, studying Art &amp; Humanities and Computer Science.<br />
                Interested in digital democracy and the systems that shape how people think, decide, and connect.<br />
                Define a problem. Solve it. Repeat — until I find the one worth everything.<br />
                Lived and found problems in Seoul, Taipei, SF, and Buenos Aires.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="snap-start min-h-screen px-8 md:px-16 pt-24 pb-32 border-b border-black">
        <div className="flex items-baseline justify-between mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Projects</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project) => {
            const CardWrapper = project.href
              ? ({ children }: { children: React.ReactNode }) => (
                  <Link href={project.href!} className="group block">{children}</Link>
                )
              : ({ children }: { children: React.ReactNode }) => (
                  <div>{children}</div>
                )

            return (
              <FadeIn key={project.id} delay={parseInt(project.id) * 60}>
              <CardWrapper>
                <div className="aspect-[4/3] bg-[#f2f2f2] mb-5 w-full relative overflow-hidden">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-base font-bold">{project.title}</span>
                  <span className="text-xs text-neutral-400 ml-4 shrink-0">{project.country} · {project.year}</span>
                </div>
                <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                  {project.category}
                </p>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {project.description}
                </p>
              </CardWrapper>
              </FadeIn>
            )
          })}
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="snap-start h-screen px-8 md:px-16 pt-24 pb-32 flex flex-col justify-center">
        <FadeIn>
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-20">Contact</p>

        <h2 className="text-[clamp(28px,4vw,56px)] font-bold leading-[0.95] tracking-tight mb-24">
          Let's Build<br />Together.
        </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3" />
          <div className="md:col-span-9">
            <ul className="flex flex-col gap-5">
              <li><AnimatedLink href="mailto:parkhaewon.co@gmail.com" label="Email" /></li>
              <li><AnimatedLink href="https://www.linkedin.com/in/parkhaewon" label="LinkedIn" external /></li>
              <li><AnimatedLink href="https://github.com/hwnprc" label="GitHub" external /></li>
              <li><AnimatedLink href="https://x.com/hwnprc" label="X" external /></li>
            </ul>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-16 py-8 border-t border-black flex items-center justify-between">
        <span className="text-xs text-neutral-400">© 2026 Haewon Park</span>
        <span className="text-xs text-neutral-400">Designed &amp; built by HP</span>
      </footer>

    </div>
  )
}
