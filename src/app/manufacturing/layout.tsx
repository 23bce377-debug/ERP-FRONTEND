import { RootLayout } from "@/components/layout/RootLayout";

export default function ManufacturingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
