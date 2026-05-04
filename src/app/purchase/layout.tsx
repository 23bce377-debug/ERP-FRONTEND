import { RootLayout } from "@/components/layout/RootLayout";

export default function PurchaseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
