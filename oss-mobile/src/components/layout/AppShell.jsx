import React from 'react';
import { Home, FileText, BookmarkCheck, ShieldCheck } from 'lucide-react';
import { PERSONA_DATA } from '../../data/regulationData';

export default function AppShell({
  currentScreen,
  onNavigate,
  cachedCount,
  downloadCount,
  viewMode,
  children
}) {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'regulations', label: 'Regulasi & PDF', icon: FileText },
    { id: 'saved', label: 'Tersimpan', icon: BookmarkCheck, badge: cachedCount }
  ];

  const isNavActive = (id) => {
    if (id === 'regulations') return currentScreen === 'list' || currentScreen === 'detail';
    return currentScreen === id;
  };

  if (viewMode === 'mobile-frame') {
    return (
      <div className="mobile-phone-frame">
        <div className="phone-status-bar">
          <span className="status-time">21.41</span>
          <span className="phone-status-label">OSS Indonesia • Mobile</span>
          <span className="battery-pct">94%</span>
        </div>

        <div className="phone-screen-body">{children}</div>

        <nav className="mobile-bottom-nav" aria-label="Navigasi Utama Mobile">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`bottom-nav-btn ${isNavActive(item.id) ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="bottom-nav-icon-wrap">
                  <Icon size={18} />
                  {item.badge > 0 && <span className="nav-mini-badge">{item.badge}</span>}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    );
  }

  return (
    <div className="desktop-app-shell">
      {/* Desktop Sidebar (240px sesuai DESIGN-SYSTEM.md Section 5.1) */}
      <aside className="desktop-sidebar" aria-label="Navigasi Utama">
        <div className="sidebar-brand">
          <div className="oss-logo-badge">OSS</div>
          <div>
            <div className="sidebar-brand-title">OSS Indonesia</div>
            <div className="sidebar-brand-sub">Layanan Regulasi PDF</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-btn ${isNavActive(item.id) ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={18} />
                <span className="sidebar-nav-label">{item.label}</span>
                {item.badge > 0 && <span className="sidebar-count-pill">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer-card">
          <div className="sidebar-persona-head">
            <ShieldCheck size={15} color="#8b1e24" />
            <span>Persona Aktif (WS 6)</span>
          </div>
          <div className="sidebar-persona-name">
            {PERSONA_DATA.name}, {PERSONA_DATA.age} thn
          </div>
          <div className="sidebar-persona-role">{PERSONA_DATA.role}</div>
          <div className="sidebar-stats-mini">
            <span>{cachedCount} Offline</span>
            <span>•</span>
            <span>{downloadCount} Unduhan</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="desktop-main-content">{children}</main>

      {/* Mobile Sticky Bottom Nav (< 1024px) */}
      <nav className="responsive-mobile-nav" aria-label="Navigasi Mobile">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-btn ${isNavActive(item.id) ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="bottom-nav-icon-wrap">
                <Icon size={18} />
                {item.badge > 0 && <span className="nav-mini-badge">{item.badge}</span>}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
