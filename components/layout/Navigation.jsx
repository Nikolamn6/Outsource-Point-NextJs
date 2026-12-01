'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Facebook, Linkedin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LOGO_URL, NAV_ITEMS, CONTACT_INFO } from '@/data/siteData';

const normalize = (p) => {
  if (!p) return '/';
  const trimmed = p.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
};

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverRef = useRef(false);
  const pathname = normalize(usePathname());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the desktop dropdown on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setDropdownOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Close menus after navigation; keep the mobile services group expanded on its pages
  useEffect(() => {
    setDropdownOpen(false);
    setMobileSubOpen(
      NAV_ITEMS.some((item) =>
        (item.children || []).some((c) => {
          const t = normalize(c.href);
          return pathname === t || pathname.startsWith(`${t}/`);
        }),
      ),
    );
  }, [pathname]);

  const isActivePath = (href) => {
    const target = normalize(href);
    if (target === '/') return pathname === '/';
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const isGroupActive = (item) => (item.children || []).some((c) => isActivePath(c.href));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-sm">
      <nav data-testid="main-navigation" aria-label="Основна навигация" className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="Outsource Point — начало">
            <img
              src={LOGO_URL}
              alt="Outsource Point"
              width={160}
              height={48}
              fetchPriority="high"
              className="h-10 md:h-12 w-auto transition-all duration-300"
              data-testid="logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const groupActive = isGroupActive(item);
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative group"
                    onPointerEnter={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      hoverRef.current = true;
                      setDropdownOpen(true);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== 'mouse') return;
                      hoverRef.current = false;
                      setDropdownOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => (hoverRef.current ? true : !o))}
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      aria-controls="services-menu"
                      className={`nav-link relative flex items-center gap-1 cursor-pointer ${
                        groupActive
                          ? 'text-[#2E4A91] font-semibold'
                          : 'text-slate-500 hover:text-[#2E4A91]'
                      }`}
                      data-testid="nav-services-trigger"
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                      />
                      {groupActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2ED573] rounded-full" />
                      )}
                    </button>

                    {/* Always rendered in the HTML (crawlable), only visually hidden when closed */}
                    <div
                      id="services-menu"
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-200 ${
                        dropdownOpen
                          ? 'visible opacity-100 translate-y-0'
                          : 'invisible opacity-0 -translate-y-1'
                      }`}
                      data-testid="nav-services-menu"
                    >
                      <ul className="min-w-[300px] bg-white rounded-xl shadow-lg border border-slate-100 py-2">
                        {item.children.map((child) => {
                          const childActive = isActivePath(child.href);
                          return (
                            <li key={child.href}>
                              <Link
                                href={`${child.href}/`}
                                className={`flex items-center justify-between gap-3 px-5 py-3 text-sm font-medium transition-colors border-l-4 ${
                                  childActive
                                    ? 'text-[#2E4A91] font-semibold bg-slate-50 border-[#2ED573]'
                                    : 'text-slate-600 border-transparent hover:bg-slate-50 hover:text-[#2E4A91]'
                                }`}
                                data-testid={`nav-${child.href.replace(/\//g, '')}`}
                              >
                                <span className="whitespace-nowrap">{child.label}</span>
                                {child.badge && (
                                  <span className="whitespace-nowrap rounded-full bg-[#2ED573]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#25b861]">
                                    {child.badge}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              }

              const isActive = isActivePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link relative ${
                    isActive
                      ? 'text-[#2E4A91] font-semibold'
                      : 'text-slate-500 hover:text-[#2E4A91]'
                  }`}
                  data-testid={`nav-${item.href.replace(/\//g, '') || 'home'}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2ED573] rounded-full" />
                  )}
                </Link>
              );
            })}
            <Link href="/zapazi-chas/">
              <Button
                className={`rounded-lg px-6 ${
                  isActivePath('/zapazi-chas')
                    ? 'bg-[#2E4A91] text-white hover:bg-[#243b75]'
                    : 'btn-secondary'
                }`}
                data-testid="nav-appointment-btn"
              >
                Запазете час
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button
                data-testid="mobile-menu-btn"
                aria-label="Отворете менюто"
                className="p-2 rounded-lg text-slate-700"
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white overflow-y-auto">
              <div className="flex flex-col gap-5 mt-6 pb-8">
                <img
                  src={LOGO_URL}
                  alt="Outsource Point"
                  width={160}
                  height={40}
                  className="h-10 w-auto object-contain mb-2"
                />
                {NAV_ITEMS.map((item) => {
                  if (item.children) {
                    const groupActive = isGroupActive(item);
                    return (
                      <div key={item.label}>
                        <button
                          type="button"
                          onClick={() => setMobileSubOpen((o) => !o)}
                          aria-expanded={mobileSubOpen}
                          aria-controls="mobile-services-menu"
                          className={`w-full flex items-center justify-between font-medium text-base transition-colors ${
                            groupActive ? 'text-[#2E4A91] font-bold' : 'text-slate-700 hover:text-[#2E4A91]'
                          }`}
                          data-testid="mobile-services-trigger"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${mobileSubOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {mobileSubOpen && (
                          <ul id="mobile-services-menu" className="mt-3 ml-1 pl-4 border-l-2 border-slate-100 space-y-3">
                            {item.children.map((child) => {
                              const childActive = isActivePath(child.href);
                              return (
                                <li key={child.href}>
                                  <Link
                                    href={`${child.href}/`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center gap-2 flex-wrap text-[15px] transition-colors ${
                                      childActive
                                        ? 'text-[#2E4A91] font-bold'
                                        : 'text-slate-600 font-medium hover:text-[#2E4A91]'
                                    }`}
                                    data-testid={`mobile-nav-${child.href.replace(/\//g, '')}`}
                                  >
                                    <span>{child.label}</span>
                                    {child.badge && (
                                      <span className="whitespace-nowrap rounded-full bg-[#2ED573]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#25b861]">
                                        {child.badge}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    );
                  }

                  const isActive = isActivePath(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-medium text-base transition-colors ${
                        isActive
                          ? 'text-[#2E4A91] font-bold border-l-4 border-[#2ED573] pl-3 -ml-3'
                          : 'text-slate-700 hover:text-[#2E4A91]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link href="/zapazi-chas/" onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    className={`rounded-lg mt-2 w-full ${
                      isActivePath('/zapazi-chas')
                        ? 'bg-[#2E4A91] text-white hover:bg-[#243b75]'
                        : 'btn-secondary'
                    }`}
                  >
                    Запазете час
                  </Button>
                </Link>

                {/* Divider and Social Links */}
                <div className="border-t border-slate-200 pt-4 mt-2">
                  <p className="text-sm text-slate-500 mb-4">Социални мрежи</p>
                  <div className="flex gap-4">
                    <a
                      href={CONTACT_INFO.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Outsource Point във Facebook"
                      className="w-10 h-10 rounded-lg bg-[#1877F2] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href={CONTACT_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Outsource Point в LinkedIn"
                      className="w-10 h-10 rounded-lg bg-[#0A66C2] flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                      data-testid="mobile-menu-linkedin-link"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
