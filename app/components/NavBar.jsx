'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded'
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined'
import { exercises } from './exercises'

export default function NavBar() {
  const pathname = usePathname()

  return (
    <aside className="sidebar">
      <Link href="/" className="brand" data-cy="brand-link">
        <span className="brand-mark"><ScienceOutlinedIcon fontSize="small" /></span>
        <span className="brand-name">igor<span>lab</span><small>PRACOWNIA TESTOWANIA</small></span>
      </Link>

      <div className="sidebar-section-label">TWOJA PRZESTRZEŃ</div>
      <nav className="navigation" aria-label="Nawigacja główna">
        <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}
          aria-current={pathname === '/' ? 'page' : undefined} data-cy="nav-home">
          <GridViewRoundedIcon fontSize="small" />
          <span>Strona główna</span>
        </Link>
        <div className="nav-divider" />
        <span className="nav-label">ĆWICZENIA</span>
        {exercises.map(({ href, navLabel, Icon, key }) => (
          <Link key={href} href={href} className={`nav-link ${pathname === href ? 'active' : ''}`}
            aria-current={pathname === href ? 'page' : undefined} data-cy={`nav-${key}`}>
            <Icon fontSize="small" />
            <span>{navLabel}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-note">
        <span className="note-dot" />
        <div><strong>Bezpieczna przestrzeń</strong><p>Eksperymentuj do woli.<br />Tu niczego nie zepsujesz.</p></div>
      </div>
      <div className="sidebar-footer">STWORZONE DO NAUKI <span>✳</span></div>
    </aside>
  )
}
