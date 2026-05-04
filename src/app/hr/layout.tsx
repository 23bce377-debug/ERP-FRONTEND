import { RootLayout } from "@/components/layout/RootLayout";

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
