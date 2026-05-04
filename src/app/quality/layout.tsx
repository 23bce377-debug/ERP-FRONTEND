import { RootLayout } from "@/components/layout/RootLayout";

export default function QualityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
