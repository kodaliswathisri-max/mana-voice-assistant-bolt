import { useMemo, useState } from 'react';
import { AlertTriangle, IndianRupee, Package, Plus, Trash2, TrendingUp } from 'lucide-react';
import type { Store } from './types';
import type { T } from './i18n';
import { formatDate, formatINR } from './i18n';
import { todayStr } from './store';
import { Button, Card, Field, inputClass, SectionTitle, VoiceButton } from './components';
import { useVoiceInput } from './useVoiceInput';

function last7Days(): string[] {
  const out: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  }
  return out;
}

export function Dashboard({ store, t, lang, go }: {
  store: Store;
  t: T;
  lang: 'en' | 'te';
  go: (tab: 'sales' | 'credit' | 'stock' | 'reminders') => void;
}) {
  const { sales, transactions, products, customers } = store.data;
  const today = todayStr();
  const todaySales = sales.filter((s) => s.date === today).reduce((sum, s) => sum + s.amount, 0);

  const pendingByCustomer = useMemo(() => {
    const map = new Map<string, number>();
    for (const tx of transactions) {
      map.set(tx.customerId, (map.get(tx.customerId) ?? 0) + (tx.type === 'credit' ? tx.amount : -tx.amount));
    }
    let total = 0;
    map.forEach((v) => { if (v > 0) total += v; });
    return { map, total };
  }, [transactions]);

  const lowStock = products.filter((p) => p.quantity <= p.lowAt);

  const week = last7Days();
  const weekTotals = week.map((d) => sales.filter((s) => s.date === d).reduce((sum, s) => sum + s.amount, 0));
  const maxWeek = Math.max(...weekTotals, 1);
  const recentPayments = transactions
    .filter((tx) => tx.type === 'payment')
    .slice(-4)
    .reverse();
  const customerName = (id: string) => customers.find((c) => c.id === id)?.name ?? '—';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          onClick={() => go('sales')}
          className="rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-4 text-left text-white shadow-sm transition-transform duration-150 active:scale-[0.98]"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
            <TrendingUp size={16} /> {t('todaySales')}
          </div>
          <div className="mt-2 flex items-baseline gap-1 text-3xl font-bold">
            <IndianRupee size={24} strokeWidth={2.5} />
            {todaySales.toLocaleString('en-IN')}
          </div>
        </button>

        <button
          onClick={() => go('reminders')}
          className="rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-4 text-left text-white shadow-sm transition-transform duration-150 active:scale-[0.98]"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-amber-50">
            <IndianRupee size={16} /> {t('totalPending')}
          </div>
          <div className="mt-2 flex items-baseline gap-1 text-3xl font-bold">
            <IndianRupee size={24} strokeWidth={2.5} />
            {pendingByCustomer.total.toLocaleString('en-IN')}
          </div>
        </button>

        <button
          onClick={() => go('stock')}
          className="rounded-2xl bg-gradient-to-br from-sky-500 to-sky-700 p-4 text-left text-white shadow-sm transition-transform duration-150 active:scale-[0.98]"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-sky-100">
            <AlertTriangle size={16} /> {t('lowStock')}
          </div>
          <div className="mt-2 text-3xl font-bold">
            {lowStock.length} <span className="text-base font-medium text-sky-100">{t('items')}</span>
          </div>
        </button>
      </div>

      <Card>
        <SectionTitle>{t('quickActions')}</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Button onClick={() => go('sales')}><Plus size={18} /> {t('addSale')}</Button>
          <Button onClick={() => go('credit')} variant="success"><Plus size={18} /> {t('addCustomer')}</Button>
          <Button onClick={() => go('stock')} variant="secondary"><Package size={18} /> {t('addProduct')}</Button>
          <Button onClick={() => go('reminders')} variant="secondary"><IndianRupee size={18} /> {t('reminders')}</Button>
        </div>
      </Card>

      <Card>
        <SectionTitle>{t('thisWeekSales')}</SectionTitle>
        <div className="flex h-36 items-end gap-2">
          {week.map((d, i) => (
            <div key={d} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10px] font-medium text-slate-500">
                {weekTotals[i] > 0 ? Math.round(weekTotals[i] / 100) / 10 + 'k' : ''}
              </span>
              <div
                className={`w-full rounded-t-lg transition-all ${d === today ? 'bg-emerald-600' : 'bg-emerald-200'}`}
                style={{ height: `${Math.max(4, (weekTotals[i] / maxWeek) * 100)}%` }}
              />
              <span className="text-[10px] text-slate-400">{d.slice(8)}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle>{t('lowStockItems')}</SectionTitle>
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-500">{t('lowStockNone')}</p>
          ) : (
            <ul className="space-y-2">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between rounded-xl bg-sky-50 px-3 py-2">
                  <span className="text-sm font-medium text-slate-700">{p.name}</span>
                  <span className="rounded-full bg-sky-600 px-2 py-0.5 text-xs font-semibold text-white">
                    {p.quantity} {t('inStock')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <SectionTitle>{t('recentPayments')}</SectionTitle>
          {recentPayments.length === 0 ? (
            <p className="text-sm text-slate-500">{t('noPaymentsYet')}</p>
          ) : (
            <ul className="space-y-2">
              {recentPayments.map((tx) => (
                <li key={tx.id} className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{customerName(tx.customerId)}</p>
                    <p className="text-xs text-slate-400">{formatDate(tx.date, lang)}</p>
                  </div>
                  <span className="text-sm font-semibold text-emerald-700">+{formatINR(tx.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

export function Sales({ store, t, lang }: {
  store: Store;
  t: T;
  lang: 'en' | 'te';
}) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(todayStr());
  const [error, setError] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [voiceTarget, setVoiceTarget] = useState<'amount' | 'note'>('amount');

  const voice = useVoiceInput(lang, (text) => {
    if (voiceTarget === 'amount') {
      const m = text.match(/\d+(\.\d+)?/);
      if (m) setAmount(m[0]);
    } else {
      setNote(text);
    }
  });

  const submit = () => {
    const value = parseFloat(amount);
    if (!amount || isNaN(value) || value <= 0) {
      setError(true);
      return;
    }
    store.addSale({ amount: value, note: note.trim(), date });
    setAmount('');
    setNote('');
    setError(false);
  };

  const recent = [...store.data.sales].reverse().slice(0, 20);
  const inputCls = `${inputClass} ${error ? 'border-red-400 ring-1 ring-red-300' : ''}`;

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>{t('addSale')}</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label={t('saleAmount')} error={error}>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                min="0"
                placeholder="0"
                value={amount}
                onChange={(e) => { setAmount(e.target.value); setError(false); }}
                className={inputCls}
              />
              <VoiceButton
                t={t}
                supported={voice.supported}
                listening={voice.listening && voiceTarget === 'amount'}
                onStart={() => { setVoiceTarget('amount'); voice.start(); }}
                onStop={voice.stop}
              />
            </div>
          </Field>
          <Field label={t('saleDate')}>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
          </Field>
        </div>
        <div className="mt-3">
          <Field label={t('saleNote')}>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={t('saleNote')}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className={inputClass}
              />
              <VoiceButton
                t={t}
                supported={voice.supported}
                listening={voice.listening && voiceTarget === 'note'}
                onStart={() => { setVoiceTarget('note'); voice.start(); }}
                onStop={voice.stop}
              />
            </div>
          </Field>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{t('required')}</p>}
        <Button onClick={submit} className="mt-3 w-full sm:w-auto">
          <Plus size={18} /> {t('addSale')}
        </Button>
      </Card>

      <Card>
        <SectionTitle count={recent.length}>{t('recentSales')}</SectionTitle>
        {recent.length === 0 ? (
          <p className="text-sm text-slate-500">{t('noSales')}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-700">{s.note || '—'}</p>
                  <p className="text-xs text-slate-400">{formatDate(s.date, lang)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-emerald-700">{formatINR(s.amount)}</span>
                  {confirmId === s.id ? (
                    <ConfirmInline
                      message={t('deleteSale')}
                      confirmLabel={t('delete')}
                      cancelLabel={t('cancel')}
                      onConfirm={() => { store.deleteSale(s.id); setConfirmId(null); }}
                      onCancel={() => setConfirmId(null)}
                    />
                  ) : (
                    <button
                      onClick={() => setConfirmId(s.id)}
                      aria-label={t('delete')}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function ConfirmInline({ message, confirmLabel, cancelLabel, onConfirm, onCancel }: {
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-red-600">{message}</span>
      <button onClick={onCancel} className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200">
        {cancelLabel}
      </button>
      <button onClick={onConfirm} className="rounded-lg bg-red-600 px-2 py-1 text-xs font-semibold text-white hover:bg-red-700">
        {confirmLabel}
      </button>
    </div>
  );
}
