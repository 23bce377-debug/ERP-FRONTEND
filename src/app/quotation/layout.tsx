import { RootLayout } from "@/components/layout/RootLayout";

export default function QuotationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
