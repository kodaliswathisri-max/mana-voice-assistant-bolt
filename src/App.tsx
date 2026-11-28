import { useEffect, useState } from 'react';
import { BarChart3, Languages, Package, Users, Bell, ShoppingCart } from 'lucide-react';
import { useStore, getStoredLang, storeLang } from './store';
import { makeT } from './i18n';
import type { Lang } from './types';
import { Dashboard, Sales } from './screens1';
import { Credit, Stock, Reminders } from './screens2';

type Tab = 'dashboard' | 'sales' | 'credit' | 'stock' | 'reminders';

export default function App() {
  const store = useStore();
  const [lang, setLang] = useState<Lang>(() => (getStoredLang() === 'te' ? 'te' : 'en'));
  const [tab, setTab] = useState<Tab>('dashboard');
  const t = makeT(lang);

  useEffect(() => {
    storeLang(lang);
  }, [lang]);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t('dashboard'), icon: <BarChart3 size={22} /> },
    { id: 'sales', label: t('sales'), icon: <ShoppingCart size={22} /> },
    { id: 'credit', label: t('credit'), icon: <Users size={22} /> },
    { id: 'stock', label: t('stock'), icon: <Package size={22} /> },
    { id: 'reminders', label: t('reminders'), icon: <Bell size={22} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 pb-24 text-slate-800" style={{ fontFamily: "'Noto Sans', 'Noto Sans Telugu', system-ui, sans-serif" }}>
      <header className="sticky top-0 z-40 bg-emerald-700 text-white shadow-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600/50">
              <Languages size={20} />
            </div>
            <h1 className="text-base font-bold sm:text-lg">{t('appName')}</h1>
          </div>
          <div className="flex rounded-full bg-emerald-800/60 p-0.5">
            {(['en', 'te'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  lang === l ? 'bg-white text-emerald-700' : 'text-emerald-100 hover:text-white'
                }`}
              >
                {l === 'en' ? 'English' : 'తెలుగు'}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-4">
        {tab === 'dashboard' && <Dashboard store={store} t={t} lang={lang} go={setTab} />}
        {tab === 'sales' && <Sales store={store} t={t} lang={lang} />}
        {tab === 'credit' && <Credit store={store} t={t} lang={lang} />}
        {tab === 'stock' && <Stock store={store} t={t} />}
        {tab === 'reminders' && <Reminders store={store} t={t} lang={lang} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                tab === item.id ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <span className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${
                tab === item.id ? 'bg-emerald-50' : ''
              }`}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
