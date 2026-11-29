import { Footer } from "@/components/dealhub/Footer";
import { CategoryHeader, CategoryStickyNav, CategoryTicker } from "@/components/dealhub/CategoryNavigation";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/dealhub/Phase4";
import { SafeRouterProvider } from "@/components/dealhub/Router";

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <SafeRouterProvider>
        <div className="min-h-screen flex flex-col" suppressHydrationWarning>
          <CategoryStickyNav />
          <CategoryHeader />
          <CategoryTicker />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </SafeRouterProvider>
      <Analytics />
    </ThemeProvider>
  );
}
