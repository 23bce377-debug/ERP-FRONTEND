import { RootLayout } from "@/components/layout/RootLayout";

export default function ExportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
