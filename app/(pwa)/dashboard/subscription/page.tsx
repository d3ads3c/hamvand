import type { Metadata } from "next";
import SubscriptionProfile from "./SubscriptionProfile";

export const metadata: Metadata = {
  title: "اشتراک همراه هموند | پنل همراهان",
  description: "جزئیات و هزینه اشتراک همراه هموند را ببینید.",
  robots: { index: false, follow: false },
};

export default function SubscriptionPage() {
  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-5xl">
        <header className="member-enter">
          <p className="text-sm font-bold text-primary">حساب همراهان</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">پروفایل من</h1>
          <p className="mt-2 text-sm leading-6 text-black/55">وضعیت عضویت و مسیر همراهی شما در هموند</p>
        </header>
        <SubscriptionProfile />
      </div>
    </main>
  );
}