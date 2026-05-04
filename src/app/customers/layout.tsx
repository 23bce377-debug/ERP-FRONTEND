import { RootLayout } from "@/components/layout/RootLayout";

export default function CustomersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
