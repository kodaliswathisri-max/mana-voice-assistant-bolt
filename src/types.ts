export type Lang = 'en' | 'te';

export interface Sale {
  id: string;
  date: string; // YYYY-MM-DD (local)
  amount: number;
  note: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  createdAt: string;
}

export type TransactionType = 'credit' | 'payment';

export interface Transaction {
  id: string;
  customerId: string;
  type: TransactionType;
  amount: number;
  date: string; // YYYY-MM-DD (local)
  note: string;
}

export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
  lowAt: number; // alert when quantity <= lowAt
}

export interface AppData {
  sales: Sale[];
  customers: Customer[];
  transactions: Transaction[];
  products: Product[];
}

export interface Store {
  data: AppData;
  addSale: (sale: Omit<Sale, 'id'>) => void;
  deleteSale: (id: string) => void;
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  adjustQuantity: (id: string, delta: number) => void;
  deleteProduct: (id: string) => void;
}
