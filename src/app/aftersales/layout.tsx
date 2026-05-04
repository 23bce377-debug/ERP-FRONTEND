import { RootLayout } from "@/components/layout/RootLayout";

export default function AfterSalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
