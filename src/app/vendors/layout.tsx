import { RootLayout } from "@/components/layout/RootLayout";

export default function VendorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
