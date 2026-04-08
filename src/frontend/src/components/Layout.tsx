import { Header } from "@/components/Header";

interface LayoutProps {
  children: React.ReactNode;
  /** Pass true to hide the footer (e.g. game screens) */
  hideFooter?: boolean;
}

export function Layout({ children, hideFooter = false }: LayoutProps) {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-4">
        {children}
      </main>

      {!hideFooter && (
        <footer className="bg-card border-t border-border py-3 text-center text-xs text-muted-foreground">
          © {year}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-accent transition-colors duration-200"
          >
            Built with love using caffeine.ai
          </a>
        </footer>
      )}
    </div>
  );
}
