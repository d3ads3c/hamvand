export type PoyeshUpdate = {
  date: string;
  title: string;
  description: string;
};

export type PoyeshDonor = {
  id: string;
  name: string | null;
  amount: number;
  date: string;
};

export type PoyeshReview = {
  name: string;
  rating: number;
  comment: string;
};

export type Poyesh = {
  slug: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  raisedAmount: number;
  donorCount: number;
  donors: PoyeshDonor[];
  reviews: PoyeshReview[];
  updates: PoyeshUpdate[];
};

export function formatPoyeshAmount(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}
