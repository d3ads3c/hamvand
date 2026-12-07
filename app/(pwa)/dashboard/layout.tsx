import { redirect } from "next/navigation";
import { getCurrentCustomer } from "@/lib/server/customer-auth";

export const runtime = "nodejs";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const customer = await getCurrentCustomer();
  if (!customer) redirect("/login?next=%2Fdashboard");
  return children;
}
