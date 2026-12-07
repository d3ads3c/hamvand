export type CampaignUpdate = {
  date: string;
  title: string;
  description: string;
};

export type CampaignSupporter = {
  name: string;
  amount: number;
};

export type CampaignDonor = {
  id: string;
  name: string | null;
  amount: number;
  date: string;
};

export type Campaign = {
  slug: string;
  title: string;
  status: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  averageMonthlySupport: number;
  updates: CampaignUpdate[];
  topSupporters: CampaignSupporter[];
  donors: CampaignDonor[];
};

export function getCampaignProgress(campaign: Campaign) {
  if (campaign.targetAmount <= 0) return 0;
  return Math.min(100, Math.round((campaign.raisedAmount / campaign.targetAmount) * 100));
}

export function formatToman(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}
