import type { Metadata } from "next";
import "./globals.css";

import { AppShell } from "@/components/dashboard/app-shell";
import { QueryProvider } from "@/lib/query/provider";

export const metadata: Metadata = {
  title: "DaBiSync Web",
  description: "Dashboard for customer integration sync operations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AppShell>{children}</AppShell>
        </QueryProvider>
      </body>
    </html>
  );
}
