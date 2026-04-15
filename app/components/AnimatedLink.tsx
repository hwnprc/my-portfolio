export default function AnimatedLink({
  href,
  label,
  external = false,
}: {
  href: string
  label: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="animated-link uppercase text-sm tracking-widest"
    >
      {label}
      <span>{external ? '↗' : '→'}</span>
    </a>
  )
}
