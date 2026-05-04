import { RootLayout } from "@/components/layout/RootLayout";

export default function SalesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
