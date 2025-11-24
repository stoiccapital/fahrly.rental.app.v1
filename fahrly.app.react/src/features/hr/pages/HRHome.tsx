import { Link } from 'react-router-dom'
import './hr-home.css'

const navItems = [
  {
    title: 'Gehaltsrechner',
    subtitle: 'Berechnen Sie Gehälter und Abzüge',
    link: '/hr/salary',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="2" x2="12" y2="22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: 'Stundenzettel',
    subtitle: 'Erfassen und verwalten Sie Arbeitszeiten',
    link: '/hr/timesheets',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Personal',
    subtitle: 'Verwalten Sie Ihre Mitarbeiter',
    link: '/hr/employees',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Recruiting',
    subtitle: 'Verwalten Sie Bewerbungen und Stellenangebote',
    link: '/hr/recruiting',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
]

export default function HRHome() {
  return (
    <main className="hr-home">
      <h1 className="hr-home__title">HR</h1>
      
      <section className="hr-home__grid">
        {navItems.map((item) => (
          <Link
            key={item.link}
            to={item.link}
            className="hr-home__card"
          >
            <div className="hr-home__card-icon">{item.icon}</div>
            <h2 className="hr-home__card-title">{item.title}</h2>
            <p className="hr-home__card-subtitle">{item.subtitle}</p>
          </Link>
        ))}
      </section>
    </main>
  )
}

