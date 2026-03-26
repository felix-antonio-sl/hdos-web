import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    path: '/',
    label: 'Panel',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    )
  },
  {
    path: '/censo',
    label: 'Censo',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  },
  {
    path: '/telecontrol',
    label: 'Telecontrol',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z"/>
      </svg>
    )
  },
  {
    path: '/rutas',
    label: 'Rutas',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
        <line x1="8" y1="2" x2="8" y2="18"/>
        <line x1="16" y1="6" x2="16" y2="22"/>
      </svg>
    )
  },
  {
    path: '/registro',
    label: 'Registro',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    )
  },
  {
    path: '/regulacion',
    label: 'Regulación',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    )
  }
];

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showNav?: boolean;
  showHeader?: boolean;
  action?: React.ReactNode;
}

export function Layout({ children, title, showNav = true, showHeader = true, action }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="layout">
      {showHeader && (
        <header className="layout-header">
          <div className="header-content">
            <div className="header-brand">
              <div className="brand-logo">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="6" fill="var(--primary)"/>
                  <path d="M16 6c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10S21.5 6 16 6z" fill="#fff"/>
                  <circle cx="16" cy="16" r="3" fill="#fff"/>
                </svg>
              </div>
              <div className="brand-text">
                <span className="brand-name">HODOM</span>
                <span className="brand-module">Teleatención</span>
              </div>
            </div>
            {title && <h1 className="header-title">{title}</h1>}
            {action && <div className="header-action">{action}</div>}
          </div>
          <div className="header-context">
            <span className="hospital-name">Hospital de San Carlos</span>
            <span className="region-name">Región de Ñuble</span>
          </div>
        </header>
      )}
      
      <main className={`layout-main ${!showHeader ? 'full-width' : ''}`}>
        {children}
      </main>
      
      {showNav && (
        <nav className="layout-nav">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}