'use client';

import Link from 'next/link';
import { Facebook, Linkedin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { LOGO_URL, NAV_ITEMS, CONTACT_INFO } from '@/data/siteData';

// Mobile slide-in menu. Loaded on demand by Navigation (after page load or on
// first tap), so its dialog code is not part of the initial page JavaScript.
const MobileMenu = ({
  open,
  onOpenChange,
  mobileSubOpen,
  setMobileSubOpen,
  isActivePath,
  isGroupActive,
}) => {
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="w-80 bg-white overflow-y-auto"
        data-testid="mobile-menu"
      >
        <SheetTitle className="sr-only">Меню</SheetTitle>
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
                              onClick={close}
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
                onClick={close}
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
          <Link href="/zapazi-chas/" onClick={close}>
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
  );
};

export default MobileMenu;
