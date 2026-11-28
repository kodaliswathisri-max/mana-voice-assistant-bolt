import type { Lang } from './types';

const en = {
  appName: 'Mana Voice Assistant',
  dashboard: 'Dashboard',
  sales: 'Sales',
  credit: 'Credit',
  stock: 'Stock',
  reminders: 'Reminders',

  todaySales: "Today's Sales",
  totalPending: 'Pending Credit',
  lowStock: 'Low Stock',
  items: 'items',
  lowStockItems: 'Low stock products',
  lowStockNone: 'All products are well stocked.',
  recentPayments: 'Recent payments',
  noPaymentsYet: 'No payments recorded yet.',
  quickActions: 'Quick actions',
  thisWeekSales: 'Last 7 days',

  addSale: 'Add Sale',
  saleAmount: 'Amount (₹)',
  saleNote: 'Note (e.g. sold rice, vegetables)',
  saleDate: 'Date',
  recentSales: 'Recent sales',
  noSales: 'No sales recorded yet. Add your first sale above.',
  today: 'Today',

  creditBook: 'Customer Credit Book',
  addCustomer: 'Add Customer',
  customerName: 'Customer name',
  phoneOptional: 'Phone number (optional)',
  pending: 'Pending',
  allSettled: 'All settled',
  addCredit: 'Add Credit',
  recordPayment: 'Record Payment',
  noCustomers: 'No customers yet. Add your first customer above.',
  history: 'Recent activity',
  noHistory: 'No credit activity yet.',
  creditGiven: 'Credit given',
  paymentReceived: 'Payment received',

  stockList: 'Product Stock',
  addProduct: 'Add Product',
  productName: 'Product name',
  quantity: 'Quantity',
  price: 'Price (₹)',
  lowAtLabel: 'Low stock alert at (quantity)',
  lowBadge: 'Low',
  inStock: 'in stock',

  pendingPayments: 'Customers with pending balance',
  noPending: 'Great! No pending payments from any customer.',
  sendWhatsApp: 'WhatsApp',
  call: 'Call',
  reminderMessage: 'Namaste {name}, a gentle reminder: your pending balance at our shop is {amount}. Kindly pay at your convenience. Thank you!',
  noPhone: 'No phone number saved',

  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  deleteSale: 'Delete this sale?',
  deleteProduct: 'Delete this product?',

  listening: 'Listening…',
  voiceHint: 'Tap the mic and speak',
  voiceNotSupported: 'Voice input is not supported in this browser. Please type instead.',
  required: 'Please fill the required fields.',
};

const te: typeof en = {
  appName: 'మా వాయిస్ అసిస్టెంట్',
  dashboard: 'డాష్‌బోర్డ్',
  sales: 'అమ్మకాలు',
  credit: 'అప్పు',
  stock: 'సరుకు',
  reminders: 'రిమైండర్లు',

  todaySales: 'ఈ రోజు అమ్మకాలు',
  totalPending: 'పెండింగ్ అప్పు',
  lowStock: 'తక్కువ స్టాక్',
  items: 'అంశాలు',
  lowStockItems: 'తక్కువ స్టాక్ ఉత్పత్తులు',
  lowStockNone: 'అన్ని ఉత్పత్తుల స్టాక్ సరిపోతుంది.',
  recentPayments: 'ఇటీవలి చెల్లింపులు',
  noPaymentsYet: 'ఇంకా చెల్లింపులు నమోదు కాలేదు.',
  quickActions: 'త్వరిత చర్యలు',
  thisWeekSales: 'గత 7 రోజులు',

  addSale: 'అమ్మకం జోడించు',
  saleAmount: 'మొత్తం (₹)',
  saleNote: 'గమనిక (ఉదా: బియ్యం, కూరగాయలు అమ్మాను)',
  saleDate: 'తేదీ',
  recentSales: 'ఇటీవలి అమ్మకాలు',
  noSales: 'ఇంకా అమ్మకాలు లేవు. పైన మొదటి అమ్మకాన్ని జోడించండి.',
  today: 'ఈ రోజు',

  creditBook: 'కస్టమర్ అప్పు పుస్తకం',
  addCustomer: 'కస్టమర్ జోడించు',
  customerName: 'కస్టమర్ పేరు',
  phoneOptional: 'ఫోన్ నంబర్ (ఐచ్ఛికం)',
  pending: 'పెండింగ్',
  allSettled: 'అంతా చెల్లించారు',
  addCredit: 'అప్పు జోడించు',
  recordPayment: 'చెల్లింపు నమోదు',
  noCustomers: 'ఇంకా కస్టమర్లు లేరు. పైన మొదటి కస్టమర్‌ను జోడించండి.',
  history: 'ఇటీవలి కార్యకలాపం',
  noHistory: 'అప్పు కార్యకలాపం ఇంకా లేదు.',
  creditGiven: 'అప్పు ఇచ్చారు',
  paymentReceived: 'చెల్లింపు అందింది',

  stockList: 'ఉత్పత్తుల స్టాక్',
  addProduct: 'ఉత్పత్తి జోడించు',
  productName: 'ఉత్పత్తి పేరు',
  quantity: 'పరిమాణం',
  price: 'ధర (₹)',
  lowAtLabel: 'ఈ పరిమాణం దగ్గర హెచ్చరిక',
  lowBadge: 'తక్కువ',
  inStock: 'స్టాక్‌లో ఉంది',

  pendingPayments: 'అప్పు ఉన్న కస్టమర్లు',
  noPending: 'బాగుంది! ఎవరికీ పెండింగ్ అప్పు లేదు.',
  sendWhatsApp: 'వాట్సాప్',
  call: 'కాల్',
  reminderMessage: 'నమస్కారం {name}, గుర్తుచేస్తున్నాం: మా దుకాణంలో మీ చెల్లించవలసిన అప్పు {amount}. సౌకర్యంగా చెల్లించండి. ధన్యవాదాలు!',
  noPhone: 'ఫోన్ నంబర్ సేవ్ చేయలేదు',

  save: 'సేవ్ చేయి',
  cancel: 'రద్దు చేయి',
  delete: 'తొలగించు',
  deleteSale: 'ఈ అమ్మకాన్ని తొలగించాలా?',
  deleteProduct: 'ఈ ఉత్పత్తిని తొలగించాలా?',

  listening: 'వింటున్నా…',
  voiceHint: 'మైక్ నొక్కి మాట్లాడండి',
  voiceNotSupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. దయచేసి టైప్ చేయండి.',
  required: 'దయచేసి అవసరమైన వివరాలు నింపండి.',
};

export const translations: Record<Lang, typeof en> = { en, te };

export type TranslationKey = keyof typeof en;

export function makeT(lang: Lang) {
  return (key: TranslationKey, vars?: Record<string, string>): string => {
    let text: string = translations[lang][key] ?? translations.en[key] ?? key;
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
      text = text.split(`{${name}}`).join(value);
      }
    }
    return text;
  };
}

export type T = ReturnType<typeof makeT>;

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function formatDate(dateStr: string, lang: Lang): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
  });
}
