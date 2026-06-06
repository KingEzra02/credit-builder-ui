import { Link, useLocation } from 'react-router-dom';

const tabs = [
  {
    path: '/dashboard',
    label: 'Home',
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
          stroke={active ? '#4a7c59' : '#9ca3af'}
          strokeWidth="1.8" strokeLinejoin="round"
          fill={active ? '#4a7c5920' : 'none'} />
        <path d="M9 21V12h6v9" stroke={active ? '#4a7c59' : '#9ca3af'}
          strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    path: '/transactions',
    label: 'Activity',
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="4"
          stroke={active ? '#4a7c59' : '#9ca3af'} strokeWidth="1.8"
          fill={active ? '#4a7c5920' : 'none'} />
        <path d="M7 12l3 3 7-7" stroke={active ? '#4a7c59' : '#9ca3af'}
          strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    path: '/loans',
    label: 'Banking',
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <rect x="2" y="6" width="20" height="14" rx="3"
          stroke={active ? '#4a7c59' : '#9ca3af'} strokeWidth="1.8"
          fill={active ? '#4a7c5920' : 'none'} />
        <path d="M2 10h20" stroke={active ? '#4a7c59' : '#9ca3af'} strokeWidth="1.8" />
        <path d="M6 15h4" stroke={active ? '#4a7c59' : '#9ca3af'}
          strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    path: '/profile',
    label: 'Account',
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4"
          stroke={active ? '#4a7c59' : '#9ca3af'} strokeWidth="1.8"
          fill={active ? '#4a7c5920' : 'none'} />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
          stroke={active ? '#4a7c59' : '#9ca3af'}
          strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-2">
      <div className="bg-white rounded-3xl shadow-xl mx-4 mb-2 px-2 py-2
                      flex items-center gap-1 w-full max-w-md">
        {tabs.map(tab => {
          const active = pathname === tab.path;
          return (
            <Link key={tab.path} to={tab.path}
              className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-2xl
                          transition-all duration-200
                          ${active ? 'bg-sage-500/10' : 'hover:bg-gray-50'}`}>
              {tab.icon(active)}
              <span className={`text-xs font-medium transition-colors
                ${active ? 'text-sage-600' : 'text-gray-400'}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}