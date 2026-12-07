import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { needsAnswer, onConsentChange, readChoice, saveChoices } from '@/lib/consent';

export const OPEN_COOKIE_SETTINGS = 'open-cookie-settings';
const POLICY_PATH = '/privacy';

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const onPolicy = pathname === POLICY_PATH;
  const gpc = typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  useEffect(() => {
    needsAnswer(['analytics']).then((need) => need && setOpen(true));
    const show = () => {
      setAnalytics(readChoice('analytics') === 'granted');
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    const off = onConsentChange(() => setAnalytics(readChoice('analytics') === 'granted'));
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, show);
      off();
    };
  }, []);

  const modal = open && !onPolicy;
  useEffect(() => {
    const root = document.getElementById('root');
    if (!modal || !root) return;
    root.setAttribute('inert', '');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') e.preventDefault();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>('button, a, [role="switch"]');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', keys);
    return () => {
      root.removeAttribute('inert');
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', keys);
    };
  }, [modal, settings]);

  useEffect(() => {
    if (!open || !onPolicy || !panelRef.current) return;
    const pad = () => (document.body.style.paddingBottom = `${panelRef.current?.offsetHeight ?? 0}px`);
    pad();
    window.addEventListener('resize', pad);
    return () => {
      window.removeEventListener('resize', pad);
      document.body.style.paddingBottom = '';
    };
  }, [open, onPolicy, settings]);

  if (!open) return null;

  const choose = (choice: 'granted' | 'denied') => {
    saveChoices({ analytics: choice });
    setOpen(false);
    setSettings(false);
  };

  const panel = (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal={modal ? 'true' : undefined}
      aria-labelledby="cookie-title"
      className={
        modal
          ? 'w-full max-w-lg rounded-2xl bg-card text-card-foreground p-6 shadow-2xl'
          : 'fixed bottom-0 inset-x-0 z-[100] border-t bg-card text-card-foreground p-4 sm:p-6 shadow-2xl'
      }
    >
      <div className={modal ? '' : 'container mx-auto max-w-3xl'}>
        <h2 id="cookie-title" className="font-heading text-lg font-semibold text-brand-navy-dark">
          {settings ? 'Cookie settings' : 'Your privacy'}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          We count visits without identifying you. If you accept, we also measure clicks and other actions. This helps us
          improve the site.{' '}
          <Link to={POLICY_PATH} className="underline text-brand-navy">Privacy policy</Link>
        </p>

        {settings && (
          <div className="mt-4 space-y-3">
            {gpc && <p className="text-sm">Your browser's privacy signal applies, so optional measurement stays off.</p>}
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Necessary</p>
                <p className="text-xs text-muted-foreground">Needed for the site to work. Always on.</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium" id="analytics-label">Analytics, provided by Lovable and Google Analytics</p>
                <p className="text-xs text-muted-foreground">Measures clicks and other actions. If off, we count visits without identifying you.</p>
              </div>
              <Switch aria-labelledby="analytics-label" checked={analytics && !gpc} disabled={gpc} onCheckedChange={setAnalytics} />
            </div>
            <Button className="w-full" onClick={() => choose(analytics && !gpc ? 'granted' : 'denied')}>
              Save choices
            </Button>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button className="bg-brand-navy text-white hover:bg-brand-navy-dark" onClick={() => choose('denied')}>Reject all</Button>
          <Button className="bg-brand-navy text-white hover:bg-brand-navy-dark" onClick={() => choose('granted')}>Accept all</Button>
        </div>
        {!settings && (
          <button type="button" onClick={() => setSettings(true)} className="mt-3 w-full text-center text-sm text-muted-foreground underline">
            Cookie settings
          </button>
        )}
      </div>
    </div>
  );

  return createPortal(
    modal ? <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">{panel}</div> : panel,
    document.body,
  );
}
