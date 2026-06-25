import { Link } from 'react-router-dom'

const cols = [
  {
    label: 'Platform',
    links: [
      { href: '/systems',      label: 'Systems' },
      { href: '/intelligence', label: 'Intelligence' },
      { href: '/operations',   label: 'Operations' },
    ],
  },
  {
    label: 'Company',
    links: [
      { href: '/about',   label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-black mt-auto">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                <path d="M11 1L21 6V16L11 21L1 16V6L11 1Z" stroke="#f97316" strokeWidth="1.2" fill="none"/>
                <circle cx="11" cy="11" r="2" fill="#f97316"/>
              </svg>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-chalk">Vanta Systems</span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Software, AI systems, robotics, and automation built for the edge. Adelaide, AU · Est. 2025.
            </p>
          </div>

          {cols.map(col => (
            <div key={col.label}>
              <p className="text-[9px] font-medium tracking-[0.22em] uppercase text-grey mb-4">{col.label}</p>
              <ul className="space-y-2.5">
                {col.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      to={href}
                      className="text-sm text-muted hover:text-chalk transition-colors duration-150"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 pt-6 border-t border-border">
          <span className="text-[10px] text-grey tracking-[0.1em]">© 2025 Vanta Systems Pty Ltd. All rights reserved.</span>
          <span className="text-[10px] text-grey tracking-[0.1em]">vantasystems.com.au · Adelaide, Australia</span>
        </div>
      </div>
    </footer>
  )
}
