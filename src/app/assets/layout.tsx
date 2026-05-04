import { RootLayout } from "@/components/layout/RootLayout";

export default function AssetsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
