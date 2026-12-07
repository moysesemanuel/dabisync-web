"use client";

import { Activity, BookOpenCheck, Building2, History, LayoutDashboard, Network } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", labelKey: "dashboard", icon: LayoutDashboard },
  { href: "/customers", labelKey: "customers", icon: Building2 },
  { href: "/integrations", labelKey: "integrations", icon: Network },
  { href: "/courses", labelKey: "coursesEnrollments", icon: BookOpenCheck },
  { href: "/logs", labelKey: "logs", icon: History },
  { href: "/sync", labelKey: "syncStatus", icon: Activity },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { language, t, toggleLanguage } = useI18n();

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-white/70 bg-white/85 shadow-sm backdrop-blur lg:block">
        <div className="flex h-20 items-center border-b border-border/70 px-6">
          <div>
            <div className="mb-2 h-1.5 w-12 rounded-full bg-accent" />
            <p className="text-xl font-semibold tracking-normal">DaBiSync</p>
            <p className="text-xs text-muted-foreground">{t("dataIntegrationControl")}</p>
          </div>
        </div>
        <nav className="space-y-2 p-4">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  active && "bg-primary text-primary-foreground shadow-sm hover:bg-primary hover:text-primary-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {t(item.labelKey)}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-white/70 bg-white/80 backdrop-blur">
          <div className="flex min-h-16 flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-primary">{t("operationsDashboard")}</p>
                <h1 className="text-xl font-semibold">DaBiSync Web</h1>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden rounded-md border bg-white/70 px-3 py-2 text-xs text-muted-foreground shadow-sm md:block">
                  {t("api")}: {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1"}
                </div>
                <Button type="button" variant="outline" size="sm" onClick={toggleLanguage} aria-label={t("language")}>
                  {language === "en" ? "PT" : "EN"}
                </Button>
              </div>
            </div>
            <nav className="flex gap-2 overflow-x-auto lg:hidden">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-md border bg-white/70 px-3 py-2 text-sm">
                  {t(item.labelKey)}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
