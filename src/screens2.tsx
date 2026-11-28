import { useMemo, useState } from 'react';
import { MessageCircle, Package, Phone, Plus, Trash2, Wallet } from 'lucide-react';
import type { Store } from './types';
import type { T } from './i18n';
import { formatDate, formatINR } from './i18n';
import { todayStr } from './store';
import { Button, Card, Field, inputClass, Modal, SectionTitle, VoiceButton } from './components';
import { useVoiceInput } from './useVoiceInput';

type CustomerTab = 'credit' | 'payment';

export function pendingAmount(transactions: { customerId: string; type: 'credit' | 'payment'; amount: number }[], customerId: string): number {
  return transactions
    .filter((tx) => tx.customerId === customerId)
    .reduce((sum, tx) => sum + (tx.type === 'credit' ? tx.amount : -tx.amount), 0);
}

function VoiceNotice({ t, listening }: { t: T; listening: boolean }) {
  if (listening) {
    return (
      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
        {t('listening')}
      </p>
    );
  }
  return null;
}

export function Credit({ store, t, lang }: { store: Store; t: T; lang: 'en' | 'te' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);

  const [txOpen, setTxOpen] = useState<{ customerId: string; type: CustomerTab } | null>(null);
  const [txAmount, setTxAmount] = useState('');
  const [txNote, setTxNote] = useState('');
  const [txError, setTxError] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const voice = useVoiceInput(lang, (text) => {
    if (txOpen) {
      const m = text.match(/\d+(\.\d+)?/);
      if (m) setTxAmount(m[0]);
      else setTxNote(text);
    } else {
      setName(text);
    }
  });

  const { customers, transactions } = store.data;

  const rows = useMemo(() => {
    return customers
      .map((c) => ({ ...c, pending: pendingAmount(transactions, c.id) }))
      .sort((a, b) => b.pending - a.pending);
  }, [customers, transactions]);

  const txHistoryFor = (customerId: string) =>
    transactions.filter((tx) => tx.customerId === customerId).slice(-5).reverse();

  const txTitle = txOpen
    ? txOpen.type === 'credit'
      ? t('addCredit')
      : t('recordPayment')
    : '';

  const openTx = (customerId: string, type: CustomerTab) => {
    setTxOpen({ customerId, type });
    setTxAmount('');
    setTxNote('');
    setTxError(false);
  };

  const submitTx = () => {
    if (!txOpen) return;
    const value = parseFloat(txAmount);
    if (!txAmount || isNaN(value) || value <= 0) {
      setTxError(true);
      return;
    }
    store.addTransaction({
      customerId: txOpen.customerId,
      type: txOpen.type,
      amount: value,
      date: todayStr(),
      note: txNote.trim(),
    });
    setTxOpen(null);
  };

  const addCustomer = () => {
    if (!name.trim()) {
      setError(true);
      return;
    }
    store.addCustomer({ name: name.trim(), phone: phone.trim() });
    setName('');
    setPhone('');
    setError(false);
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>{t('addCustomer')}</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label={t('customerName')} error={error}>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={t('customerName')}
                value={name}
                onChange={(e) => { setName(e.target.value); setError(false); }}
                className={`${inputClass} ${error ? 'border-red-400 ring-1 ring-red-300' : ''}`}
              />
              <VoiceButton
                t={t}
                supported={voice.supported}
                listening={voice.listening}
                onStart={voice.start}
                onStop={voice.stop}
              />
            </div>
          </Field>
          <Field label={t('phoneOptional')}>
            <input
              type="tel"
              inputMode="tel"
              placeholder="98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{t('required')}</p>}
        <Button onClick={addCustomer} className="mt-3 w-full sm:w-auto">
          <Plus size={18} /> {t('addCustomer')}
        </Button>
      </Card>

      <Card>
        <SectionTitle count={rows.length}>{t('creditBook')}</SectionTitle>
        {rows.length === 0 ? (
          <p className="text-sm text-slate-500">{t('noCustomers')}</p>
        ) : (
          <ul className="space-y-2">
            {rows.map((c) => (
              <li key={c.id} className="rounded-xl bg-slate-50 ring-1 ring-slate-100">
                <button
                  onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                  className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{c.name}</p>
                    <p className="text-xs text-slate-400">{c.phone || t('noPhone')}</p>
                  </div>
                  {c.pending > 0 ? (
                    <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
                      {formatINR(c.pending)}
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {t('allSettled')}
                    </span>
                  )}
                </button>

                {expanded === c.id && (
                  <div className="border-t border-slate-100 px-3 pb-3 pt-2">
                    <div className="flex flex-wrap gap-2">
                      <Button onClick={() => openTx(c.id, 'credit')} variant="primary" className="!min-h-10 !px-3 !py-1.5 text-xs">
                        <Wallet size={14} /> {t('addCredit')}
                      </Button>
                      <Button onClick={() => openTx(c.id, 'payment')} variant="success" className="!min-h-10 !px-3 !py-1.5 text-xs">
                        <Plus size={14} /> {t('recordPayment')}
                      </Button>
                    </div>
                    <p className="mt-3 text-xs font-medium text-slate-400">{t('history')}</p>
                    {txHistoryFor(c.id).length === 0 ? (
                      <p className="mt-1 text-xs text-slate-400">{t('noHistory')}</p>
                    ) : (
                      <ul className="mt-1 space-y-1">
                        {txHistoryFor(c.id).map((tx) => (
                          <li key={tx.id} className="flex items-center justify-between text-xs">
                            <span className="text-slate-500">
                              {formatDate(tx.date, lang)} · {tx.type === 'credit' ? t('creditGiven') : t('paymentReceived')}
                              {tx.note ? ` · ${tx.note}` : ''}
                            </span>
                            <span className={`font-semibold ${tx.type === 'credit' ? 'text-amber-700' : 'text-emerald-700'}`}>
                              {tx.type === 'credit' ? '+' : '−'}{formatINR(tx.amount)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Modal open={txOpen !== null} title={txTitle} onClose={() => setTxOpen(null)}>
        <div className="space-y-3">
          <Field label={t('saleAmount')} error={txError}>
            <div className="flex gap-2">
              <input
                type="number"
                inputMode="decimal"
                min="0"
                placeholder="0"
                value={txAmount}
                onChange={(e) => { setTxAmount(e.target.value); setTxError(false); }}
                className={`${inputClass} ${txError ? 'border-red-400 ring-1 ring-red-300' : ''}`}
              />
              <VoiceButton
                t={t}
                supported={voice.supported}
                listening={voice.listening}
                onStart={voice.start}
                onStop={voice.stop}
              />
            </div>
            <VoiceNotice t={t} listening={voice.listening} />
          </Field>
          <Field label={t('saleNote')}>
            <input
              type="text"
              value={txNote}
              onChange={(e) => setTxNote(e.target.value)}
              className={inputClass}
            />
          </Field>
          <div className="flex gap-2 pt-1">
            <Button onClick={() => setTxOpen(null)} variant="secondary" className="flex-1">{t('cancel')}</Button>
            <Button onClick={submitTx} className="flex-1">{t('save')}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function Stock({ store, t }: { store: Store; t: T }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [lowAt, setLowAt] = useState('5');
  const [error, setError] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const submit = () => {
    const qty = parseFloat(quantity);
    const pr = parseFloat(price);
    if (!name.trim() || isNaN(qty) || isNaN(pr)) {
      setError(true);
      return;
    }
    store.addProduct({
      name: name.trim(),
      quantity: Math.max(0, Math.round(qty)),
      price: Math.max(0, pr),
      lowAt: Math.max(0, parseInt(lowAt, 10) || 5),
    });
    setName('');
    setQuantity('');
    setPrice('');
    setError(false);
  };

  const products = [...store.data.products].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>{t('addProduct')}</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="col-span-2">
            <Field label={t('productName')} error={error}>
              <input
                type="text"
                placeholder={t('productName')}
                value={name}
                onChange={(e) => { setName(e.target.value); setError(false); }}
                className={`${inputClass} ${error ? 'border-red-400 ring-1 ring-red-300' : ''}`}
              />
            </Field>
          </div>
          <Field label={t('quantity')} error={error && !name.trim()}>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              placeholder="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label={t('price')} error={error && name.trim() !== '' && quantity === ''}>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <div className="mt-3">
          <Field label={t('lowAtLabel')}>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              value={lowAt}
              onChange={(e) => setLowAt(e.target.value)}
              className={`${inputClass} max-w-32`}
            />
          </Field>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{t('required')}</p>}
        <Button onClick={submit} className="mt-3 w-full sm:w-auto">
          <Plus size={18} /> {t('addProduct')}
        </Button>
      </Card>

      <Card>
        <SectionTitle count={products.length}>{t('stockList')}</SectionTitle>
        {products.length === 0 ? (
          <p className="text-sm text-slate-500">{t('noCustomers')}</p>
        ) : (
          <ul className="space-y-2">
            {products.map((p) => {
              const isLow = p.quantity <= p.lowAt;
              return (
                <li key={p.id} className="rounded-xl bg-slate-50 px-3 py-3 ring-1 ring-slate-100">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 truncate text-sm font-semibold text-slate-800">
                        {p.name}
                        {isLow && (
                          <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-600">
                            {t('lowBadge')}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-400">{formatINR(p.price)} · {p.quantity} {t('inStock')}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        onClick={() => store.adjustQuantity(p.id, -1)}
                        aria-label="−1"
                        className="h-10 w-10 rounded-full bg-white text-lg font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <button
                        onClick={() => store.adjustQuantity(p.id, 1)}
                        aria-label="+1"
                        className="h-10 w-10 rounded-full bg-emerald-600 text-lg font-bold text-white hover:bg-emerald-700"
                      >
                        +
                      </button>
                      {confirmId === p.id ? (
                        <button
                          onClick={() => { store.deleteProduct(p.id); setConfirmId(null); }}
                          className="rounded-lg bg-red-600 px-2 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          {t('delete')}?
                        </button>
                      ) : (
                        <button
                          onClick={() => setConfirmId(p.id)}
                          aria-label={t('delete')}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                  {confirmId === p.id && (
                    <p className="mt-2 text-xs text-red-500">{t('deleteProduct')}</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}

export function Reminders({ store, t, lang }: { store: Store; t: T; lang: 'en' | 'te' }) {
  const { customers, transactions } = store.data;
  const pending = customers
    .map((c) => ({ ...c, pending: pendingAmount(transactions, c.id) }))
    .filter((c) => c.pending > 0)
    .sort((a, b) => b.pending - a.pending);

  const reminderText = (name: string, amount: number) =>
    t('reminderMessage', { name, amount: formatINR(amount) }).split('₹').join('Rs.');

  const whatsapp = (c: { name: string; phone: string; pending: number }) => {
    if (!c.phone) return;
    const text = encodeURIComponent(reminderText(c.name, c.pending));
    window.open(`https://wa.me/91${c.phone.replace(/\D/g, '')}?text=${text}`, '_blank', 'noopener');
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle count={pending.length}>{t('pendingPayments')}</SectionTitle>
        {pending.length === 0 ? (
          <p className="text-sm text-slate-500">{t('noPending')}</p>
        ) : (
          <ul className="space-y-3">
            {pending.map((c) => (
              <li key={c.id} className="rounded-xl bg-amber-50 px-3 py-3 ring-1 ring-amber-100">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.phone || t('noPhone')}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-500 px-3 py-1 text-sm font-bold text-white">
                    {formatINR(c.pending)}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    onClick={() => whatsapp(c)}
                    variant="success"
                    className="flex-1 !min-h-10 !px-3 text-xs"
                  >
                    <MessageCircle size={14} /> {t('sendWhatsApp')}
                  </Button>
                  {c.phone && (
                    <a
                      href={`tel:+91${c.phone.replace(/\D/g, '')}`}
                      className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200"
                    >
                      <Phone size={14} /> {t('call')}
                    </a>
                  )}
                  <Button
                    onClick={() => store.addTransaction({ customerId: c.id, type: 'payment', amount: c.pending, date: todayStr(), note: 'Full settlement' })}
                    variant="primary"
                    className="flex-1 !min-h-10 !px-3 text-xs"
                  >
                    <Package size={14} /> {t('recordPayment')}
                  </Button>
                </div>
                <p className="mt-2 line-clamp-2 text-xs italic text-slate-500">“{reminderText(c.name, c.pending)}”</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <p className="px-1 text-center text-xs text-slate-400">
        {lang === 'te' ? 'వాట్సాప్ ద్వారా రిమైండర్ పంపండి లేదా కాల్ చేయండి' : 'Send a reminder on WhatsApp or call the customer directly'}
      </p>
    </div>
  );
}
