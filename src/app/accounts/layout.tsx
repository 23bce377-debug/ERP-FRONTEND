import { RootLayout } from "@/components/layout/RootLayout";

export default function AccountsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
