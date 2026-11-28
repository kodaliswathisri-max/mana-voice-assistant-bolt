import { useCallback, useEffect, useState } from 'react';
import type { AppData, Customer, Product, Sale, Store, Transaction } from './types';

const STORAGE_KEY = 'mana-voice-assistant-data';
const LANG_KEY = 'mana-voice-assistant-lang';

function todayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function daysAgoStr(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function sampleData(): AppData {
  const customers: Customer[] = [
    { id: 'c1', name: 'Ramesh Kumar', phone: '9876543210', createdAt: daysAgoStr(20) },
    { id: 'c2', name: 'Lakshmi Devi', phone: '9812345678', createdAt: daysAgoStr(18) },
    { id: 'c3', name: 'Srinivas Rao', phone: '', createdAt: daysAgoStr(12) },
    { id: 'c4', name: 'Anjali Sharma', phone: '9900112233', createdAt: daysAgoStr(8) },
  ];

  const transactions: Transaction[] = [
    { id: 't1', customerId: 'c1', type: 'credit', amount: 450, date: daysAgoStr(6), note: 'Rice bag, oil' },
    { id: 't2', customerId: 'c1', type: 'payment', amount: 200, date: daysAgoStr(3), note: 'Paid cash' },
    { id: 't3', customerId: 'c2', type: 'credit', amount: 620, date: daysAgoStr(4), note: 'Monthly kirana' },
    { id: 't4', customerId: 'c3', type: 'credit', amount: 180, date: daysAgoStr(2), note: 'Sugar, tea powder' },
    { id: 't5', customerId: 'c4', type: 'credit', amount: 300, date: daysAgoStr(5), note: 'Vegetables' },
    { id: 't6', customerId: 'c4', type: 'payment', amount: 300, date: daysAgoStr(1), note: 'UPI payment' },
  ];

  const products: Product[] = [
    { id: 'p1', name: 'Rice (1kg)', quantity: 42, price: 55, lowAt: 10 },
    { id: 'p2', name: 'Sunflower Oil (1L)', quantity: 8, price: 140, lowAt: 10 },
    { id: 'p3', name: 'Sugar (1kg)', quantity: 25, price: 45, lowAt: 8 },
    { id: 'p4', name: 'Tea Powder (250g)', quantity: 5, price: 90, lowAt: 8 },
    { id: 'p5', name: 'Toor Dal (1kg)', quantity: 18, price: 130, lowAt: 6 },
    { id: 'p6', name: 'Detergent Pack', quantity: 12, price: 60, lowAt: 5 },
  ];

  const sales: Sale[] = [
    { id: 's1', date: daysAgoStr(6), amount: 1250, note: 'Morning sales' },
    { id: 's2', date: daysAgoStr(5), amount: 980, note: 'Evening sales' },
    { id: 's3', date: daysAgoStr(4), amount: 1540, note: 'Weekly bulk order' },
    { id: 's4', date: daysAgoStr(3), amount: 860, note: 'Daily sales' },
    { id: 's5', date: daysAgoStr(2), amount: 1720, note: 'Festival rush' },
    { id: 's6', date: daysAgoStr(1), amount: 1130, note: 'Daily sales' },
    { id: 's7', date: todayStr(), amount: 640, note: 'Morning sales' },
    { id: 's8', date: todayStr(), amount: 380, note: 'Cold drinks & snacks' },
  ];

  return { sales, customers, transactions, products };
}

function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppData;
      if (parsed && Array.isArray(parsed.sales) && Array.isArray(parsed.customers)) {
        return {
          sales: parsed.sales,
          customers: parsed.customers,
          transactions: parsed.transactions ?? [],
          products: parsed.products ?? [],
        };
      }
    }
  } catch {
    // corrupted storage: fall through to sample data
  }
  const initial = sampleData();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  } catch {
    // storage unavailable: run in-memory
  }
  return initial;
}

export function useStore(): Store {
  const [data, setData] = useState<AppData>(loadData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // storage full or unavailable
    }
  }, [data]);

  const addSale = useCallback((sale: Omit<Sale, 'id'>) => {
    setData((d) => ({ ...d, sales: [...d.sales, { ...sale, id: uid() }] }));
  }, []);

  const deleteSale = useCallback((id: string) => {
    setData((d) => ({ ...d, sales: d.sales.filter((s) => s.id !== id) }));
  }, []);

  const addCustomer = useCallback((customer: Omit<Customer, 'id' | 'createdAt'>) => {
    setData((d) => ({
      ...d,
      customers: [...d.customers, { ...customer, id: uid(), createdAt: todayStr() }],
    }));
  }, []);

  const addTransaction = useCallback((tx: Omit<Transaction, 'id'>) => {
    setData((d) => ({ ...d, transactions: [...d.transactions, { ...tx, id: uid() }] }));
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id'>) => {
    setData((d) => ({ ...d, products: [...d.products, { ...product, id: uid() }] }));
  }, []);

  const adjustQuantity = useCallback((id: string, delta: number) => {
    setData((d) => ({
      ...d,
      products: d.products.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + delta) } : p,
      ),
    }));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setData((d) => ({ ...d, products: d.products.filter((p) => p.id !== id) }));
  }, []);

  return { data, addSale, deleteSale, addCustomer, addTransaction, addProduct, adjustQuantity, deleteProduct };
}

export { todayStr };
export function getStoredLang(): string | null {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch {
    return null;
  }
}
export function storeLang(lang: string) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // storage unavailable
  }
}
