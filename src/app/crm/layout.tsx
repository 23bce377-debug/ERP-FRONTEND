import { RootLayout } from "@/components/layout/RootLayout";

export default function CRMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
