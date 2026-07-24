import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { Footer } from "./Footer";
import { BottomNav } from "./BottomNav";
import { cn } from "@/lib/utils/cn";

interface ShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Application shell — composes Sidebar, TopBar, main content, Footer, and BottomNav.
 * The main content area uses a left offset (ml-16 on tablet, ml-60 on desktop)
 * to account for the fixed sidebar width.
 */
export function Shell({ children, className }: ShellProps) {
  return (
    <div className="min-h-screen bg-surface-page">
      <Sidebar />

      {/* Main column — offset by sidebar width */}
      <div className={cn("flex flex-col min-h-screen md:ml-16 lg:ml-60", className)}>
        <TopBar />

        <main className="flex-1 px-4 md:px-6 lg:px-8 py-6 pb-20 md:pb-6 animate-fade-in">
          {children}
        </main>

        <Footer />
      </div>

      {/* Mobile bottom nav — fixed, above main content */}
      <BottomNav />
    </div>
  );
}
