export type DonationCampaign = {
  kind: "campaign" | "poyesh";
  slug: string;
  title: string;
  status: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  raisedAmount: number;
  targetAmount: number;
};

export type DonationWorkgroup = {
  name: string;
  campaigns: DonationCampaign[];
};

export type DonationActivity = DonationCampaign & { kind: "campaign" | "poyesh" };
