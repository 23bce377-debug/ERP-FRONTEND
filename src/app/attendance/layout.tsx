import { RootLayout } from "@/components/layout/RootLayout";

export default function AttendanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
