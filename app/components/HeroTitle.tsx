'use client'

const lines = [
  { text: 'Define problems with humanities.', delay: '0.3s' },
  { text: 'Solve them with code.', delay: '1.0s' },
]

export default function HeroTitle() {
  return (
    <div className="mb-28 flex flex-col items-start">
      {lines.map(({ text, delay }, i) => (
        <div key={i} className="relative w-fit">
          {/* Always visible: black text on white */}
          <span className="text-[clamp(28px,4.5vw,64px)] font-bold leading-[0.95] tracking-tight block text-black">
            {text}
          </span>
          {/* Black block sweeps in from left, pauses, exits to right */}
          <div
            className="absolute inset-0 bg-black"
            style={{
              animation: `heroSweep 1.5s cubic-bezier(0.77, 0, 0.18, 1) ${delay} both`,
            }}
          >
            <span className="text-[clamp(28px,4.5vw,64px)] font-bold leading-[0.95] tracking-tight block text-white whitespace-nowrap">
              {text}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
