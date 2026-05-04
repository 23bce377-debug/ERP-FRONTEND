import { RootLayout } from "@/components/layout/RootLayout";

export default function DispatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
