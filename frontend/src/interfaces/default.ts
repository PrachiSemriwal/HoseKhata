// Auth user (already familiar to you)
export interface IUser {
  _id: string;
  fullname: string;
  email: string;
}

// -------- MILK --------

// Daily milk entry (POST /api/milk-entry)
export interface IMilkEntry {
  user: string;
  date: string; // ISO
  pricePerLitre: number;
  quantities: Record<string, number>; // Babita -> 1.5
}

// Milk bill (POST /api/milk-bill/generate)
export interface IMilkBill {
  fromDate: string;
  toDate: string;
  totalsInLitres: Record<string, number>;
  totalsInAmount: Record<string, number>;
  totalMilk: number;
  totalAmount: number;
}

// -------- VEGETABLE --------

export interface IVegetableItem {
  name: string;
  entries: Record<
    string,
    {
      qty: string;
      amount: number;
    }
  >;
}

export interface IVegetableBill {
  user: string;
  date: string;
  members: string[];
  items: IVegetableItem[];
  totals: Record<string, number>;
  grandTotal: number;
}

// -------- GROCERY --------

export interface IGroceryItem {
  name: string;
  quantity: string;
}

export interface IGroceryList {
  _id?: string;
  user: string;
  title: string;
  items: IGroceryItem[];
}
