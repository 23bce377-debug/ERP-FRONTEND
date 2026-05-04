import { RootLayout } from "@/components/layout/RootLayout";

export default function BOMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
