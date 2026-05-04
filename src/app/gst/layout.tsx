import { RootLayout } from "@/components/layout/RootLayout";

export default function GSTLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
