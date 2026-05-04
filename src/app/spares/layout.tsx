import { RootLayout } from "@/components/layout/RootLayout";

export default function SparesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
