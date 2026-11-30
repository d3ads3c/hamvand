import type { Metadata } from "next";
import CommunityBoard from "./CommunityBoard";

export const metadata: Metadata = {
  title: "باشگاه همراهان | هموند",
  description: "پیشرفت همراهی، پیشنهاد کمپین و رأی‌گیری اعضای هموند.",
  robots: { index: false, follow: false },
};

export default function CommunityPage() {
  return <CommunityBoard />;
}