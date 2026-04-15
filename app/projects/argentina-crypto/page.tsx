import Image from 'next/image'
import Link from 'next/link'

export default function ArgentinaCrypto() {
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
          src="https://www.shutterstock.com/image-photo/one-hand-hold-bitcoin-btc-600nw-2199963807.jpg"
          alt="Argentina Crypto Ecosystem"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Economics / Crypto Research · 2025 · Buenos Aires, Argentina
          </p>
          <h1 className="text-[clamp(24px,4vw,56px)] font-bold leading-[1.05] tracking-tight max-w-4xl">
            Argentina Crypto Ecosystem
          </h1>
          <p className="text-base text-neutral-500 mt-6 max-w-2xl italic">
            "Technology Born from a Vacuum of Trust, Yet Innovation Without Roots"
          </p>
        </div>
      </section>

      {/* Central Thesis */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Thesis</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-base leading-relaxed font-medium text-neutral-800 border-l-2 border-black pl-6">
              "Argentina has not adopted crypto. It is merely consuming a new layer to avoid the failures of the peso."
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
              Argentina is frequently cited among the world's top countries for crypto adoption. But this report argues those figures rest on a structural illusion.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              The peso has undergone a functional collapse — government credibility at rock bottom after decades of defaults, exchange rate controls eroding institutional stability, and inflation exceeding 100% annually destroying purchasing power. Two alternatives emerged: dollar cash and crypto. But these two operate on fundamentally different trust mechanisms, and the data conflates them.
            </p>
            <p className="text-base leading-loose text-neutral-800 mt-6">
              Field interviews reveal the real picture: the vast majority of users of apps like Lemon, Belo, and Arq do not know they are using blockchain-based infrastructure. Users experience a peso/dollar interface (Layer 3). Statistics aggregate Layer 1 blockchain transactions. The result is a structural gap between data and reality — and a deeper question: <em>did Argentines adopt crypto because they trust the philosophy of decentralization, or because it was simply less bad than the peso?</em>
            </p>
          </div>
        </div>
      </section>

      {/* Key Findings */}
      <section className="px-8 md:px-16 py-24 inset-divider">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Key Findings</p>
          </div>
          <div className="md:col-span-8 flex flex-col gap-8">

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Invisible Crypto</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Blockchain has become invisible plumbing. Users interact with pesos and dollars; the underlying infrastructure is crypto. This raises a pointed question: if Lemon or Belo replaced their blockchain with a centralized database tomorrow, would users notice? If not — what is the actual purpose of blockchain in that ecosystem?
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Digital Dollarization</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Argentina's most-used stablecoins are USDT and USDC — dollar-backed, dollar-denominated. When Argentines choose USDT over pesos, they are not choosing decentralization. They are choosing digital dollarization. The sovereignty trilemma (Sovereignty / Stability / Liquidity) plays out again: no system achieves all three, and Argentines are gravitating toward the option that sacrifices sovereignty for liquidity and stability.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Trust Stalled in Transit</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                The staged model of trust transfer runs: Awareness → Experimentation → Habit → Trust → Sovereignty. Argentina is stuck between Experimentation and Habit. The extreme distrust of the peso accelerated crypto adoption — but that same history of repeated betrayal has made it difficult to psychologically invest in any new system. Argentines have learned how not to trust.
              </p>
            </div>

            <div className="border-l-2 border-black pl-6">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-400 mb-2">Argentina as Leading Indicator</p>
              <p className="text-sm leading-relaxed text-neutral-700">
                Argentina is not an exceptional case — it is a leading indicator. Structural distrust of national currencies, dependence on dollarization, and high smartphone penetration paired with low financial infrastructure are patterns repeating across Turkey, Nigeria, and Venezuela. The critical structural question is whether Argentina's crypto adoption is a voluntary choice or a forced adaptation. If the Milei government's stabilization efforts succeed, crypto adoption could paradoxically decline.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Report */}
      <section className="px-8 md:px-16 py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">Report</p>
          </div>
          <div className="md:col-span-8">
            <a
              href="/papers/argentina-crypto-report.pdf"
              download
              className="text-sm border-b border-black pb-px"
            >
              Download PDF
            </a>
          </div>
        </div>

        <div className="w-full border border-black">
          <iframe
            src="/papers/argentina-crypto-report.pdf"
            className="w-full"
            style={{ height: '80vh' }}
            title="Argentina Crypto Ecosystem — Full Report"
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
