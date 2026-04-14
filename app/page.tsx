const projects = [
  { id: '01', title: 'Milei Logos', category: 'AI / NLP', year: '2024', description: 'Multi-agent fact-checking pipeline for political speech.' },
  { id: '02', title: 'Project Name', category: 'Web Design', year: '2024', description: 'Short description of the project and its context.' },
  { id: '03', title: 'Project Name', category: 'Brand Identity', year: '2023', description: 'Short description of the project and its context.' },
  { id: '04', title: 'Project Name', category: 'Data Visualization', year: '2023', description: 'Short description of the project and its context.' },
  { id: '05', title: 'Project Name', category: 'Research', year: '2023', description: 'Short description of the project and its context.' },
  { id: '06', title: 'Project Name', category: 'Engineering', year: '2022', description: 'Short description of the project and its context.' },
]

const writings = [
  { title: 'On Designing for Clarity', date: 'Mar 2024', slug: '#' },
  { title: 'The Case for Whitespace', date: 'Jan 2024', slug: '#' },
  { title: 'Typography as Structure', date: 'Nov 2023', slug: '#' },
]

export default function Home() {
  return (
    <div className="min-h-screen">

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-black flex items-center justify-between px-8 md:px-16 h-14">
        <span className="text-base font-bold tracking-tight">Haewon Park</span>
        <ul className="flex gap-8">
          {[
            { label: 'About', href: '#about' },
            { label: 'Projects', href: '#projects' },
            { label: 'Writings', href: '#writings' },
            { label: 'Contact', href: '#contact' },
          ].map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="text-xs uppercase tracking-widest">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero + About */}
      <section id="about" className="px-8 md:px-16 pt-24 pb-32 border-b border-black">
        <h1 className="text-[clamp(28px,4.5vw,64px)] font-bold leading-[0.95] tracking-tight mb-28">
          Define problems with humanities.<br />Solve them with code.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8">
            <p className="text-lg leading-loose">
              <strong>Haewon Park</strong> — student at <a href="https://www.minerva.edu/" className="border-b border-black pb-px">Minerva University</a>, studying Art &amp; Humanities and Computer Science.<br />
              Interested in digital democracy and the systems that shape how people think, decide, and connect.<br />
              Define a problem. Solve it. Repeat — until I find the one worth everything.<br />
              Lived and found problems in Seoul, Taipei, SF, and Buenos Aires.
            </p>
          </div>

        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-16 pt-24 pb-32 border-b border-black">
        <div className="flex items-baseline justify-between mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Selected Work</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project) => (
            <div key={project.id}>
              {/* Thumbnail placeholder — replace with next/image */}
              <div className="aspect-[4/3] bg-[#f2f2f2] mb-5 w-full" />

              <div className="flex items-baseline justify-between mb-1">
                <span className="text-sm font-bold">{project.title}</span>
                <span className="text-xs text-neutral-400 ml-4 shrink-0">{project.year}</span>
              </div>
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">
                {project.category}
              </p>
              <p className="text-sm leading-relaxed text-neutral-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Writings */}
      <section id="writings" className="px-8 md:px-16 pt-24 pb-32 border-b border-black">
        <div className="flex items-baseline justify-between mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Writings</p>
        </div>

        <div>
          {writings.map((post, i) => (
            <a
              key={post.slug + i}
              href={post.slug}
              className="flex items-baseline justify-between py-7 border-t border-black"
            >
              <div className="flex items-baseline gap-10">
                <span className="text-xs text-neutral-400 w-5 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-base">{post.title}</span>
              </div>
              <span className="text-xs text-neutral-400 ml-8 shrink-0">{post.date}</span>
            </a>
          ))}
          <div className="border-t border-black" />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-16 pt-24 pb-32">
        <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-20">Contact</p>

        <h2 className="text-[clamp(28px,4vw,56px)] font-bold leading-[0.95] tracking-tight mb-24">
          Let's Build<br />Together.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-3" />
          <div className="md:col-span-9">
            <ul className="flex flex-col gap-3">
              <li>
                <a href="mailto:parkhaewon.co@gmail.com" className="text-sm border-b border-black pb-px">
                  parkhaewon.co@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/parkhaewon" className="text-sm border-b border-black pb-px">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/hwnprc" className="text-sm border-b border-black pb-px">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://x.com/hwnprc" className="text-sm border-b border-black pb-px">
                  X
                </a>
              </li>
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
